# SkinSight

Web-based information system for personalized cosmetic ingredient analysis.

Most skincare apps tell you *what* an ingredient is. SkinSight tells you *why it matters for your specific skin* — and checks whether product combinations contain known ingredient conflicts.

## What it does

| Feature | Description |
|---|---|
| Ingredient analysis | Rule-based safety score (0–100) personalized to your skin type and allergens |
| Compatibility checker | Search the product catalog, select 2–4 products, and check for known conflicting ingredient pairs (e.g. Retinol + Salicylic Acid); selected products show their photos |
| Explainable output | Every flagged ingredient gets a plain-language explanation referencing your skin profile |
| User profile | Stores skin type, conditions (acne-prone, rosacea, eczema, hyperpigmentation), and personal allergen list |
| Favorites & history | Save products, track past analyses with scores and flagged ingredients |
| Product photos | Looks up package photos by product name and brand in Open Beauty Facts, links to the source, and shows an explicit unavailable state when no close match is found |
| Same-category alternatives | Suggests other products in the same category and lets users check for known interactions; category alone is not presented as evidence that an alternative is safer |

Analysis and compatibility results are limited by the ingredient and interaction data stored in SkinSight. A missing known interaction does not guarantee a product or combination is safe. Analysis is unavailable when a product has no catalog-listed ingredients, and analysis results disclose the number of catalog-listed ingredients assessed.

## Catalog chat

Set `GEMINI_API_KEY` in the project-root `.env` for Docker Compose, or in the backend
environment on Render. Start locally with `docker compose up -d --build backend`.
After signing in, open **Skin chat**. The backend sends the question and retrieved
catalog evidence to Gemini and returns the answer with links to products. If the key
is missing or generation is unavailable, the chat displays catalog results directly.
Use `GEMINI_MODEL` to override the default `gemini-3.1-flash-lite`.
## Tech stack

| Layer | Technology | Why |
|---|---|---|
| Frontend | React 18, TypeScript, Tailwind CSS, React Query, Zustand | Type-safe component UI; React Query handles server state caching automatically |
| Backend | Spring Boot 3, Java 17, Spring Security, Spring Data JPA | Layered architecture (Controller → Service → Repository) maps cleanly to the domain |
| Database | PostgreSQL 16 | Native `text[]` arrays for allergens and skin conditions; `JSONB` for flexible analysis result storage |
| Auth | JWT (jjwt 0.12.5) + BCrypt | Stateless auth with short-lived access tokens and refresh token rotation/revocation |
| Migrations | Flyway | Version-controlled schema; V1 creates all tables, V2 seeds 30 ingredients + 5 interaction rules |
| Container | Docker, Docker Compose | Single `docker-compose.yml` starts PostgreSQL with health check; backend waits for healthy DB |

## Architecture decisions

**Why PostgreSQL over MySQL?** `JSONB` support for storing analysis results as flexible structured data, and native array types for allergen/condition lists — avoids a separate join table for simple string collections.

**Why a rule-based engine instead of ML?** Full transparency and auditability. Every safety score is traceable to explicit flag records in the database — no black box, no commercial bias. Skin-type flags are stored per ingredient and resolved at runtime against the user's profile.

**Why separate `IngredientFlag` and `IngredientInteraction` tables?** Flags handle per-ingredient safety per skin type (one-to-many). Interactions handle conflicts between ingredient *pairs* across products (many-to-many self-join on ingredients). Keeping them separate lets the rule engine evaluate them independently.

## Rule engine logic

```
For each ingredient in the product:
  1. Look up IngredientFlag for user's skin type → BENEFICIAL / NEUTRAL / CAUTION / AVOID
  2. If ingredient INCI name is in user's allergen list → override to AVOID
  3. Safety score starts at 100
     - subtract 5 per CAUTION
     - subtract 15 per AVOID
     - clamp at 0
  4. Assign label: GREAT (≥80) / GOOD (≥60) / CAUTION (≥40) / POOR (<40)
  5. Generate natural language explanation for every non-neutral ingredient
```

Seeded conflict rules: Retinol + Salicylic Acid (HIGH), Retinol + Glycolic Acid (HIGH), Vitamin C + Niacinamide (MEDIUM), Salicylic Acid + Glycolic Acid (MEDIUM), Retinol + Lactic Acid (MEDIUM).

## Quick start

**Prerequisites:** Java 17+, Node.js 18+, Docker

### Run with Docker Compose

The Compose backend starts on port `8081` and waits for PostgreSQL to become healthy. Flyway applies migrations when the backend starts.

```bash
# Start PostgreSQL and the backend
docker compose up --build -d postgres backend

docker compose logs -f backend
```

In another terminal, start the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. To run the backend outside Docker instead, start PostgreSQL with `docker compose up -d postgres`, then run `mvn spring-boot:run` from `backend`. The local Spring configuration uses the database connection in `backend/src/main/resources/application.yml`.

## Deploy backend to Render and frontend to Vercel

### 1. Deploy the Neon-connected backend

1. Push the repository to GitHub.
2. In Render, select **New > Blueprint** and connect the GitHub repository.
3. Select [render.yaml](render.yaml). Render will create `skinsight-backend`.
4. In the service environment settings, set:

   - `SPRING_DATASOURCE_URL`: `jdbc:postgresql://<neon-host>/<database>?sslmode=require&channel_binding=require`
   - `SPRING_DATASOURCE_USERNAME`: the Neon database owner
   - `SPRING_DATASOURCE_PASSWORD`: a newly rotated Neon password
   - `CORS_ALLOWED_ORIGINS`: `https://<your-vercel-project>.vercel.app`
   - `JWT_SECRET`: a long random value

5. Deploy the service. Wait until it reports `Live`, then test:

   ```text
   https://<your-render-service>.onrender.com/api/products?page=0&size=1
   ```

The response should contain product data with HTTP 200. Render supplies the `PORT` value automatically.

### 2. Connect the Vercel frontend

1. Open the frontend project in Vercel.
2. Go to **Settings > Environment Variables**.
3. Add `VITE_API_BASE_URL` for Production, Preview, and Development:

   ```text
   https://<your-render-service>.onrender.com/api
   ```

4. Redeploy the frontend from **Deployments**.
5. Confirm the `CORS_ALLOWED_ORIGINS` value contains the exact Vercel domain, without a trailing slash.

If using a custom Vercel domain, add both domains to `CORS_ALLOWED_ORIGINS` as a comma-separated list:

```text
https://skinsight.vercel.app,https://www.example.com
```

## Project structure

```
skinsight/
├── docker-compose.yml
├── backend/                    Spring Boot 3 / Java 17
│   └── src/main/java/com/skinsight/
│       ├── auth/               JWT auth (register, login, refresh, logout)
│       ├── user/               Profile, favorites
│       ├── product/            Search, detail
│       ├── ingredient/         Ingredient database + flags
│       ├── analysis/           Rule engine + history
│       ├── compatibility/      Conflict checker
│       ├── admin/              Product/ingredient CRUD (ADMIN role)
│       └── common/             Security config, error handling
└── frontend/                   React 18 / TypeScript / Tailwind CSS
    └── src/
        ├── pages/              Landing, Auth, Products, Profile, Dashboard, Compatibility
        ├── components/         UI primitives, AnalysisPanel, CompatibilityReport
        ├── hooks/              useAuth, useProducts, useAnalysis, useCompatibility
        ├── api/                Axios API layer
        └── store/              Zustand auth store
```

## API reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Register |
| POST | `/api/auth/login` | — | Login → JWT pair |
| POST | `/api/auth/refresh` | — | Refresh access token |
| POST | `/api/auth/logout` | ✓ | Revoke refresh token |
| GET | `/api/users/me` | ✓ | Get profile |
| PUT | `/api/users/me/profile` | ✓ | Update skin type / allergens |
| GET | `/api/users/me/favorites` | ✓ | Favorites list |
| POST | `/api/users/me/favorites/{id}` | ✓ | Add favorite |
| DELETE | `/api/users/me/favorites/{id}` | ✓ | Remove favorite |
| GET | `/api/products` | — | Search + filter products (paginated) |
| GET | `/api/products/{id}` | — | Product detail with ingredients |
| POST | `/api/analysis/{productId}` | ✓ | Run ingredient analysis |
| GET | `/api/analysis/history` | ✓ | Analysis history (paginated) |
| POST | `/api/compatibility/check` | ✓ | Check compatibility between products |
| POST | `/api/admin/products` | ADMIN | Create product |
| PUT | `/api/admin/products/{id}` | ADMIN | Update product |
| POST | `/api/admin/ingredients` | ADMIN | Create ingredient with flags |
| PUT | `/api/admin/ingredients/{id}` | ADMIN | Update ingredient flags |

## Notes

- First registered user gets `USER` role. To promote to admin: `UPDATE users SET role='ADMIN' WHERE email='your@email.com'`
- The product catalog is seeded through Flyway migrations; listed ingredients and interaction rules are not guaranteed to be complete or current
- Product-photo search uses the Open Beauty Facts API. Exact brand/name matches are preferred; photos can be absent, and users can confirm a displayed match locally on the current device
- A compatibility result with no conflicts means no known conflict was found in SkinSight's data; it is not a safety guarantee
- All analysis outputs carry non-medical disclaimers — SkinSight is a decision-support tool, not a medical instrument. Always verify the product's current ingredient label and consult a dermatologist when appropriate
- Unauthenticated requests to protected API endpoints return `401 Unauthorized`; authenticated users who lack permission receive `403 Forbidden`
- Passwords stored as BCrypt hashes; skin profile data is user-controlled and used only for personalization
