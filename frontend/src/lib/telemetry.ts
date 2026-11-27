interface TelemetryEvent {
  name: string
  timestamp: string
  properties: Record<string, string | number | boolean>
}

const TELEMETRY_KEY = 'skinsight.telemetry.events'

export function trackTelemetry(
  name: string,
  properties: Record<string, string | number | boolean> = {}
) {
  try {
    const saved = localStorage.getItem(TELEMETRY_KEY)
    const events = saved ? JSON.parse(saved) as TelemetryEvent[] : []
    events.push({ name, timestamp: new Date().toISOString(), properties })
    localStorage.setItem(TELEMETRY_KEY, JSON.stringify(events.slice(-500)))
  } catch {
    // Telemetry must never block the core skincare workflow.
  }
}

export function readTelemetry() {
  try {
    const saved = localStorage.getItem(TELEMETRY_KEY)
    return saved ? JSON.parse(saved) as TelemetryEvent[] : []
  } catch {
    return []
  }
}
