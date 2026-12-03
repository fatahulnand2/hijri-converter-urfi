import type { CalendarDate } from '../types/calendar'
import { ISLAMIC_EPOCH_JDN } from './julianDay'

export const HIJRI_MONTHS = [
  'Muharam', 'Safar', 'Rabiulawal', 'Rabiulakhir', 'Jumadilawal', 'Jumadilakhir',
  'Rajab', 'Syakban', 'Ramadan', 'Syawal', 'Zulkaidah', 'Zulhijah',
]

export const HIJRI_LEAP_YEARS_IN_CYCLE = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29]

export function getHijriCyclePosition(year: number): number {
  return ((year - 1) % 30) + 1
}

export function isHijriLeapYear(year: number): boolean {
  return HIJRI_LEAP_YEARS_IN_CYCLE.includes(getHijriCyclePosition(year))
}

export function getHijriYearType(year: number): 'Kabisat' | 'Basitah' {
  return isHijriLeapYear(year) ? 'Kabisat' : 'Basitah'
}

export function getHijriMonthDays(year: number, month: number): number {
  if (!Number.isInteger(month) || month < 1 || month > 12) return 0
  if (month === 12) return isHijriLeapYear(year) ? 30 : 29
  return month % 2 === 1 ? 30 : 29
}

export function getHijriYearDays(year: number): number {
  return isHijriLeapYear(year) ? 355 : 354
}

export function getHijriYearStartJDN(year: number): number {
  if (!Number.isInteger(year) || year < 1) throw new Error('Tahun Hijriah harus bilangan bulat positif.')
  return ISLAMIC_EPOCH_JDN + 354 * (year - 1) + Math.floor((3 + 11 * year) / 30)
}

export function hijriToJDN(year: number, month: number, day: number): number {
  const error = validateHijriDate({ year, month, day })
  if (error) throw new Error(error)

  // The month offset is 0, 30, 59, 89, ... for alternating 30/29-day months.
  const daysBeforeMonth = Math.floor((59 * (month - 1) + 1) / 2)
  return (
    ISLAMIC_EPOCH_JDN +
    354 * (year - 1) +
    Math.floor((3 + 11 * year) / 30) +
    daysBeforeMonth +
    day - 1
  )
}

export function jdnToHijri(jdn: number): CalendarDate {
  if (!Number.isInteger(jdn)) throw new Error('JDN harus berupa bilangan bulat.')
  if (jdn < ISLAMIC_EPOCH_JDN) throw new Error('Tanggal berada sebelum epoch 1 Muharam 1 H yang didukung.')

  // Estimate the year, then correct it against exact year-start boundaries.
  let year = Math.floor((jdn - ISLAMIC_EPOCH_JDN) / 354) + 1
  while (jdn < getHijriYearStartJDN(year)) year -= 1
  while (jdn >= getHijriYearStartJDN(year + 1)) year += 1

  let remainingDays = jdn - getHijriYearStartJDN(year)
  let month = 1

  while (month <= 12) {
    const monthDays = getHijriMonthDays(year, month)
    if (remainingDays < monthDays) break
    remainingDays -= monthDays
    month += 1
  }

  if (month > 12) throw new Error('Gagal menentukan tanggal Hijriah dari JDN.')
  return { year, month, day: remainingDays + 1 }
}

export function validateHijriDate(date: CalendarDate): string | null {
  const { year, month, day } = date
  if (![year, month, day].every(Number.isInteger)) return 'Tanggal Hijriah harus berupa angka bulat.'
  if (year < 1 || year > 999999) return 'Tahun Hijriah harus berada pada rentang 1–999999.'
  if (month < 1 || month > 12) return 'Bulan Hijriah harus berada pada rentang 1–12.'
  const maxDay = getHijriMonthDays(year, month)
  if (day < 1 || day > maxDay) {
    return month === 12 && !isHijriLeapYear(year)
      ? 'Bulan Zulhijah pada tahun basitah hanya memiliki 29 hari.'
      : `${HIJRI_MONTHS[month - 1]} pada tahun ${year} memiliki ${maxDay} hari.`
  }
  return null
}

export function getHijriMonthName(month: number): string {
  return HIJRI_MONTHS[month - 1] ?? 'Bulan tidak valid'
}
