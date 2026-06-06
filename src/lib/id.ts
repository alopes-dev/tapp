// src/lib/id.ts
let seq = 0

/** Runtime-only unique id. Safe to use in app code (not in tests/workflows). */
export function newId(prefix: string): string {
  seq += 1
  return `${prefix}_${Date.now().toString(36)}_${seq}`
}
