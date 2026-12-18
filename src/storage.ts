import { newId, readPeople, validPeople, type Resident } from './bookmarks'
import { islands } from './islands'
export type Entry = { island: number; p: Resident }
export const allPeople = () => islands.map((_, i) => readPeople(i).map((p) => ({ ...p })))
export function entries(data: Resident[][]): Entry[] {
  return data.flatMap((ps, island) => ps.map((p) => ({ p, island })))
}
export const binKey = 'islet.bin',
  recentKey = 'islet.recent'
export function stored<T>(key: string, empty: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') ?? empty
  } catch {
    return empty
  }
}
export function historyList() {
  const urls = stored<string[]>(recentKey, [])
  return Array.isArray(urls) ? urls : []
}
export function remember(url: string) {
  if (!entries(allPeople()).some((x) => x.p.url === url)) return
  try {
    localStorage.setItem(
      recentKey,
      JSON.stringify([url, ...historyList().filter((u) => u !== url)].slice(0, 30)),
    )
  } catch {}
}
export function bin() {
  const data = stored<Entry[]>(binKey, [])
  return Array.isArray(data)
    ? data.filter((e) => e && Number.isInteger(e.island) && islands[e.island] && validPeople([e.p]))
    : []
}
export function archive(island: number, ps: Resident[]) {
  if (!ps.length) return
  localStorage.setItem(binKey, JSON.stringify([...ps.map((p) => ({ p, island })), ...bin()].slice(0, 100)))
}
export function download(data: unknown, name: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
  a.download = name + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
export function writeAll(changes: Map<string, string | null>) {
  const old = new Map<string, string | null>()
  const write = (v: string | null, k: string) =>
    v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v)
  try {
    changes.forEach((v, k) => {
      const before = localStorage.getItem(k)
      write(v, k)
      old.set(k, before)
    })
  } catch {
    Array.from(old)
      .reverse()
      .forEach(([k, v]) => write(v, k))
    throw Error('保存失败，请检查存储空间')
  }
}
export function mergePeople(base: Resident[][], incoming: Resident[][]) {
  const urls = new Set(base.flat().map((p) => p.url))
  let skipped = 0
  incoming.forEach((ps, i) =>
    ps.forEach((p) => {
      if (urls.has(p.url)) {
        skipped++
        return
      }
      urls.add(p.url)
      base[i].push({ ...p, id: newId() })
    }),
  )
  return skipped
}
