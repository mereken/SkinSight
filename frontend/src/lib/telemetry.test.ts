import { describe, expect, it } from 'vitest'
import { readTelemetry, trackTelemetry } from './telemetry'

describe('telemetry', () => {
  it('does not fail when browser storage is unavailable', () => {
    expect(() => trackTelemetry('shelf_click')).not.toThrow()
  })

  it('returns an empty event list outside browser storage', () => {
    expect(readTelemetry()).toEqual([])
  })
})
