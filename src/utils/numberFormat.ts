export function stripNonDigits(input: string): string {
  return (input || '').replace(/\D+/g, '')
}

export function formatWithSpaces(raw: string): string {
  const digits = stripNonDigits(raw)
  if (!digits) return ''
  // group by 3 from the end
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

export function isEditKey(e: KeyboardEvent): boolean {
  const allowed = [
    'Backspace',
    'Delete',
    'ArrowLeft',
    'ArrowRight',
    'Home',
    'End',
    'Tab',
  ]
  if (allowed.includes(e.key)) return true
  if (e.ctrlKey || e.metaKey) return true // support copy/paste/select all, etc.
  return false
}

export function nextCaretPosAfterFormat(
  prevFormatted: string,
  prevCaret: number,
  nextRaw: string
): number {
  // Heuristic: place caret as close as possible to where the user typed/removed.
  // Count digits to the left of caret before, then place after formatting by matching same count.
  const leftDigitsBefore = prevFormatted.slice(0, prevCaret).replace(/\D+/g, '').length
  const nextFormatted = formatWithSpaces(nextRaw)
  let seen = 0
  for (let i = 0; i < nextFormatted.length; i++) {
    if (/\d/.test(nextFormatted[i])) {
      seen++
    }
    if (seen >= leftDigitsBefore + 1) {
      return i + 1
    }
  }
  // fallback to end
  return nextFormatted.length
}
