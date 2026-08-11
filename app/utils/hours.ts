/**
 * Single source of truth for opening hours.
 *
 * Set HOURS_CONFIRMED = false while the schedule is in flux - the UI then
 * degrades to an honest "verify by phone" state instead of showing times
 * that might be wrong. (The hours were hidden entirely before this
 * redesign; commit 1b198cb.)
*/
export const HOURS_CONFIRMED = false

export const DAY_CS = ['Neděle', 'Pondělí', 'Úterý', 'Středa', 'Čtvrtek', 'Pátek', 'Sobota'] as const

/** [startMinutes, endMinutes] pairs, keyed by JS day (0 = Sunday). */
export const HOURS: Record<number, [number, number][]> = {
  1: [[480, 690], [750, 1020]],
  2: [[480, 690], [750, 960]],
  3: [[480, 690], [750, 840]],
  4: [[480, 690], [750, 840]],
  5: [[480, 720]],
  6: [],
  0: [],
}

export const hm = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`

/** Prague wall-clock, independent of the visitor's device timezone. */
export function pragueNow(): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Prague',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date())
  const get = (t: string) => parts.find(p => p.type === t)!.value
  const map: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
  return { day: map[get('weekday')] ?? 0, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export type Status = { state: 'open' | 'pause' | 'closed'; text: string }

export function openingStatus(): Status {
  if (!HOURS_CONFIRMED) {
    return { state: 'pause', text: 'Hodiny ověřte telefonicky' }
  }
  const { day, minutes } = pragueNow()
  const today = HOURS[day] ?? []

  const now = today.find(s => minutes >= s[0] && minutes < s[1])
  if (now) return { state: 'open', text: `Otevřeno do ${hm(now[1])}` }

  const next = today.find(s => minutes < s[0])
  if (next && today.length > 1 && minutes >= today[0]![1]) {
    return { state: 'pause', text: `Pauza, otevřeme v ${hm(next[0])}` }
  }
  if (next) return { state: 'closed', text: `Zavřeno, otevřeme v ${hm(next[0])}` }

  let d = day
  let hop = 0
  do { d = (d + 1) % 7; hop++ } while (!(HOURS[d] ?? []).length && hop < 8)
  const when = hop === 1 ? 'zítra' : DAY_CS[d]!.toLowerCase()
  return { state: 'closed', text: `Zavřeno, ${when} od ${hm(HOURS[d]![0]![0])}` }
}
