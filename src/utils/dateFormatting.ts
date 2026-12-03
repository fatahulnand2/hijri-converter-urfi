import type { CalendarDate } from '../types/calendar'
import { getGregorianMonthName } from '../algorithms/gregorianCalendar'
import { getHijriMonthName } from '../algorithms/hijriCalendar'

export function formatGregorianDate(date: CalendarDate): string {
  return `${date.day} ${getGregorianMonthName(date.month)} ${date.year} M`
}

export function formatHijriDate(date: CalendarDate): string {
  return `${date.day} ${getHijriMonthName(date.month)} ${date.year} H`
}

export function formatShortGregorian(date: CalendarDate): string {
  return `${date.day} ${getGregorianMonthName(date.month)} ${date.year}`
}

export function formatShortHijri(date: CalendarDate): string {
  return `${date.day} ${getHijriMonthName(date.month)} ${date.year}`
}
