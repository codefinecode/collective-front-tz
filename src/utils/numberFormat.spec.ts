import { describe, it, expect } from 'vitest'
import { stripNonDigits, formatWithSpaces, nextCaretPosAfterFormat } from './numberFormat'

describe('numberFormat utils', () => {
  it('stripNonDigits removes non-digits', () => {
    expect(stripNonDigits('abc123 45-6')).toBe('123456')
    expect(stripNonDigits('')).toBe('')
    expect(stripNonDigits('  ')).toBe('')
  })

  it('formatWithSpaces groups digits by 3 from right', () => {
    expect(formatWithSpaces('')).toBe('')
    expect(formatWithSpaces('1')).toBe('1')
    expect(formatWithSpaces('12')).toBe('12')
    expect(formatWithSpaces('123')).toBe('123')
    expect(formatWithSpaces('1234')).toBe('1 234')
    expect(formatWithSpaces('12345')).toBe('12 345')
    expect(formatWithSpaces('1234567')).toBe('1 234 567')
    expect(formatWithSpaces('1 2 3 4 5 6 7')).toBe('1 234 567')
  })

  it('nextCaretPosAfterFormat tries to keep caret near typed place', () => {
    const prevFormatted = '12 345'
    const prevCaret = 6 // end
    const nextRaw = '1234567'
    const pos = nextCaretPosAfterFormat(prevFormatted, prevCaret, nextRaw)
    const nextFormatted = '1 234 567'
    expect(pos).toBeGreaterThan(0)
    expect(pos).toBeLessThanOrEqual(nextFormatted.length)
  })
})
