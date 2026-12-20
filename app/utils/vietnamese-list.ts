/** Joins names the Vietnamese way: "A", "A và B", "A, B và C". */
export function joinVietnameseList(items: string[]): string {
  if (items.length < 2) return items[0] ?? ''
  return `${items.slice(0, -1).join(', ')} và ${items[items.length - 1]}`
}
