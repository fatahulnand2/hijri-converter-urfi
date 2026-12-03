import type { CalendarDate } from '../types/calendar'

export const GREGORIAN_MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

export function isGregorianLeapYear(year: number): boolean {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)
}

export function getGregorianMonthDays(year: number, month: number): number {
  if (!Number.isInteger(month) || month < 1 || month > 12) return 0
  const days = [31, isGregorianLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  return days[month - 1]
}

export function validateGregorianDate(date: CalendarDate): string | null {
  const { year, month, day } = date
  if (![year, month, day].every(Number.isInteger)) return 'Tanggal harus berupa angka bulat.'
  if (year < 1 || year > 9999) return 'Tahun Masehi harus berada pada rentang 1–9999.'
  if (month < 1 || month > 12) return 'Bulan Masehi harus berada pada rentang 1–12.'
  const maxDay = getGregorianMonthDays(year, month)
  if (day < 1 || day > maxDay) return `Tanggal tidak valid. ${GREGORIAN_MONTHS[month - 1]} ${year} memiliki ${maxDay} hari.`
  return null
}

export function getGregorianMonthName(month: number): string {
  return GREGORIAN_MONTHS[month - 1] ?? 'Bulan tidak valid'
}
