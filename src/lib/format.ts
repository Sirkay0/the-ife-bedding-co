const naira = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 })

/** 215000 -> "₦215,000" */
export function formatNaira(amount: number): string {
  return `₦${naira.format(amount)}`
}
