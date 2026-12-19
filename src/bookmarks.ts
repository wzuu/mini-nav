import { jobs, islandRoles, type Role } from './jobs'
export const areas = { field: '麦田', mill: '风车', bakery: '面包房', dock: '码头' }

export type Area = keyof typeof areas
export interface Resident {
  id: string
  nickname?: string
  mode?: 'free' | 'local' | 'fixed'
  pin?: [number, number]
  favorite?: boolean
  badge?: string
  icon?: string
  hair?: string
  skin?: string
  style?: 'short' | 'braids' | 'bun'
  accessory?: 'none' | 'glasses' | 'bow'
  expression?: 'normal' | 'smile' | 'sleep'
  action?: 'auto' | 'wave' | 'rest' | 'work'
  headgear?: 'job' | 'cap' | 'bare'

  name: string
  url: string
  role: Role
  area: Area
  hat: string
  coat: string
}

export const palette = [
  '#ee5845',
  '#ffbd32',
  '#fff1d2',
  '#75ad66',
  '#3e99ad',
  '#325da5',
  '#9264b5',
  '#ed8d92',
  '#a76236',
]
export const defaults: Resident[] = [
  {
    id: '1',
    name: '百度',
    url: 'https://www.baidu.com/',
    role: 'farmer',
    area: 'field',
    hat: '#ffcf56',
    coat: '#4385be',
  },
  {
    id: '2',
    name: '哔哩哔哩',
    url: 'https://www.bilibili.com/',
    role: 'gardener',
    area: 'field',
    hat: '#ef6256',
    coat: '#ffeeab',
  },
  {
    id: '3',
    name: 'Google',
    url: 'https://www.google.com/',
    role: 'farmer',
    area: 'field',
    hat: '#efb537',
    coat: '#e96333',
  },
  {
    id: '4',
    name: 'GitHub',
    url: 'https://github.com/',
    role: 'postman',
    area: 'mill',
    hat: '#3766bb',
    coat: '#2e70b9',
  },
  {
    id: '5',
    name: '知乎',
    url: 'https://www.zhihu.com/',
    role: 'gardener',
    area: 'mill',
    hat: '#bb5553',
    coat: '#4b935e',
  },
  {
    id: '6',
    name: '小红书',
    url: 'https://www.xiaohongshu.com/',
    role: 'baker',
    area: 'bakery',
    hat: '#fff6e5',
    coat: '#f05942',
  },
  {
    id: '7',
    name: '豆瓣',
    url: 'https://www.douban.com/',
    role: 'farmer',
    area: 'bakery',
    hat: '#80b757',
    coat: '#32918b',
  },
  {
    id: '8',
    name: 'YouTube',
    url: 'https://www.youtube.com/',
    role: 'baker',
    area: 'bakery',
    hat: '#fff4d8',
    coat: '#478aae',
  },
  {
    id: '9',
    name: '维基百科',
    url: 'https://zh.wikipedia.org/',
    role: 'sailor',
    area: 'dock',
    hat: '#fff7ed',
    coat: '#376a9b',
  },
  {
    id: '10',
    name: 'Gmail',
    url: 'https://mail.google.com/',
    role: 'postman',
    area: 'dock',
    hat: '#db4335',
    coat: '#e6553b',
  },
  {
    id: '11',
    name: '知意',
    url: 'https://3kkk.cn/',
    role: 'farmer',
    area: 'field',
    hat: '#fff1d2',
    coat: '#3e99ad',
  },
]
export function defaultPeople(id: number): Resident[] {
  if (!id) return defaults.map((p) => ({ ...p }))
  const local = islandRoles(id)
  return defaults.map((p, i) => {
    const role = local[i % local.length]
    const { hat, coat } = jobs[role]
    return { ...p, role, hat, coat }
  })
}
// Keep existing bookmarks on the original island.
export const peopleKey = (id: number) => (id === 0 ? 'islet.people.v1' : 'islet.people.v1.' + id)
const unsaved = new Map<number, Resident[]>()
export function normalize(raw: string) {
  const input = raw.trim()
  if (!input || /[\s\\]/.test(input)) return null
  const local = /^(?:localhost|127(?:\.\d+){3}|\[::1\])(?=[:/?#]|$)/i.test(input)
  const absolute = /^https?:\/\//i.test(input)
  try {
    const u = new URL(absolute ? input : (local ? 'http://' : 'https://') + input)
    if (!['https:', 'http:'].includes(u.protocol) || !u.hostname || u.password || u.username) return null
    if (!absolute && !local && !u.hostname.includes('.') && !u.hostname.startsWith('[')) return null
    return u.href
  } catch {
    return null
  }
}
export const limit = 100
export const newId = () => Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
export function validPeople(data: unknown): data is Resident[] {
  return (
    Array.isArray(data) &&
    data.length <= limit &&
    new Set(data.map((p) => p?.id)).size === data.length &&
    data.every(
      (p) =>
        p &&
        typeof p.id === 'string' &&
        p.id.trim() &&
        p.id.length <= 128 &&
        p.id !== 'reset' &&
        typeof p.name === 'string' &&
        p.name.trim() &&
        p.name.length <= 48 &&
        (p.nickname === undefined || p.nickname.length <= 16) &&
        (p.favorite === undefined || typeof p.favorite === 'boolean') &&
        (p.mode === undefined || ['free', 'local', 'fixed'].includes(p.mode)) &&
        (p.action === undefined || ['auto', 'wave', 'rest', 'work'].includes(p.action)) &&
        (p.style === undefined || ['short', 'braids', 'bun'].includes(p.style)) &&
        (p.headgear === undefined || ['job', 'cap', 'bare'].includes(p.headgear)) &&
        (p.expression === undefined || ['normal', 'smile', 'sleep'].includes(p.expression)) &&
        (p.accessory === undefined || ['none', 'glasses', 'bow'].includes(p.accessory)) &&
        [p.hair, p.skin].every(
          (v) => v === undefined || (typeof v === 'string' && /^#[a-f0-9]{6}$/i.test(v)),
        ) &&
        (p.icon === undefined ||
          (typeof p.icon === 'string' &&
            p.icon.length <= 12288 &&
            /^data:image\/png;base64,[a-zA-Z0-9+/]+=*$/.test(p.icon))) &&
        (p.badge === undefined || (typeof p.badge === 'string' && p.badge.length <= 4)) &&
        (p.pin === undefined ||
          (Array.isArray(p.pin) &&
            p.pin.length === 2 &&
            p.pin.every(Number.isFinite) &&
            Math.hypot(p.pin[0] / 8.52, p.pin[1] / 5.85) < 1.1)) &&
        (p.nickname === undefined || typeof p.nickname === 'string') &&
        typeof p.hat === 'string' &&
        typeof p.coat === 'string' &&
        typeof p.name === 'string' &&
        typeof p.id === 'string' &&
        typeof p.role === 'string' &&
        Object.hasOwn(jobs, p.role) &&
        typeof p.area === 'string' &&
        Object.hasOwn(areas, p.area) &&
        typeof p.url === 'string' &&
        p.url.length <= 4096 &&
        normalize(p.url) === p.url &&
        /^#[a-f\d]{6}$/i.test(p.hat) &&
        /^#[a-f\d]{6}$/i.test(p.coat),
    )
  )
}
export function readPeople(id: number): Resident[] {
  const pending = unsaved.get(id)
  if (pending) return pending
  try {
    const data = JSON.parse(localStorage.getItem(peopleKey(id)) ?? 'null')
    // Older versions had no per-island cap. Do not discard an existing large collection.
    if (
      validPeople(data) ||
      (Array.isArray(data) && data.length > limit && data.every((p) => validPeople([p])))
    )
      return data
  } catch {}
  return id === 0 ? defaultPeople(0) : []
}
export function savePeople(id: number, people: Resident[]) {
  try {
    localStorage.setItem(peopleKey(id), JSON.stringify(people))
    unsaved.delete(id)
    return true
  } catch {
    unsaved.set(id, people)
    return false
  }
}
