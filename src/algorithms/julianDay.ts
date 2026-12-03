/**
 * Julian Day Number utilities.
 * All calendar dates in this project are represented as integer JDNs at noon
 * convention boundaries, matching the supplied Hisab Urfi epoch.
 */
export const ISLAMIC_EPOCH_JDN = 1948440

export function gregorianToJDN(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12)
  const y = year + 4800 - a
  const m = month + 12 * a - 3

  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  )
}

export function jdnToGregorian(jdn: number): { year: number; month: number; day: number } {
  if (!Number.isInteger(jdn)) throw new Error('JDN harus berupa bilangan bulat.')

  const a = jdn + 32044
  const b = Math.floor((4 * a + 3) / 146097)
  const c = a - Math.floor((146097 * b) / 4)
  const d = Math.floor((4 * c + 3) / 1461)
  const e = c - Math.floor((1461 * d) / 4)
  const m = Math.floor((5 * e + 2) / 153)

  const day = e - Math.floor((153 * m + 2) / 5) + 1
  const month = m + 3 - 12 * Math.floor(m / 10)
  const year = 100 * b + d - 4800 + Math.floor(m / 10)

  return { year, month, day }
}

export function getDayOfWeek(jdn: number): string {
  const weekdays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']
  return weekdays[((jdn % 7) + 7) % 7]
}
