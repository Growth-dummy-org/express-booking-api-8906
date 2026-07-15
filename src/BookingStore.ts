// Node/Express + TypeScript booking API (build variant 5)

export interface Booking {
  id: number
  name: string
  owner?: string
}

const items: Booking[] = []
let seq = 0

export function all(): Booking[] {
  return items
}

export function add(name: string): Booking {
  const item: Booking = { id: ++seq, name }
  items.push(item)
  return item
}
