const isDigit = (char: string) => /^[0-9]$/.test(char)

/** Align by place value even when a thousands separator or a leading digit appears. */
export function rollingDigits(current: string, previous: string) {
  const before = Array.from(previous).filter(isDigit)
  let offset = before.length - Array.from(current).filter(isDigit).length
  return Array.from(current, (char) => {
    const prior = isDigit(char) ? before[offset++] : undefined
    return { char, outgoing: prior !== char ? prior : undefined }
  })
}
