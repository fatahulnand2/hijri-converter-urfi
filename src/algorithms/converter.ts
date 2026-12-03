import type { CalendarDate, ConversionResult } from '../types/calendar'
import { gregorianToJDN, getDayOfWeek, ISLAMIC_EPOCH_JDN, jdnToGregorian } from './julianDay'
import { getGregorianMonthDays, validateGregorianDate } from './gregorianCalendar'
import {
  getHijriCyclePosition,
  getHijriMonthDays,
  getHijriYearDays,
  getHijriYearType,
  hijriToJDN,
  isHijriLeapYear,
  jdnToHijri,
  validateHijriDate,
} from './hijriCalendar'

export function convertGregorianToHijri(date: CalendarDate): ConversionResult {
  const validationError = validateGregorianDate(date)
  if (validationError) throw new Error(validationError)

  const jdn = gregorianToJDN(date.year, date.month, date.day)
  if (jdn < ISLAMIC_EPOCH_JDN) {
    throw new Error('Tanggal Masehi berada sebelum 19 Juli 622 M, di luar rentang perhitungan yang didukung.')
  }

  const hijri = jdnToHijri(jdn)
  return buildResult(date, hijri, jdn)
}

export function convertHijriToGregorian(date: CalendarDate): ConversionResult {
  const validationError = validateHijriDate(date)
  if (validationError) throw new Error(validationError)

  const jdn = hijriToJDN(date.year, date.month, date.day)
  const gregorian = jdnToGregorian(jdn)
  return buildResult(gregorian, date, jdn)
}

function buildResult(gregorian: CalendarDate, hijri: CalendarDate, jdn: number): ConversionResult {
  return {
    gregorian,
    hijri,
    jdn,
    weekday: getDayOfWeek(jdn),
    hijriLeapYear: isHijriLeapYear(hijri.year),
    hijriYearType: getHijriYearType(hijri.year),
    hijriCyclePosition: getHijriCyclePosition(hijri.year),
    hijriYearDays: getHijriYearDays(hijri.year),
    hijriMonthDays: getHijriMonthDays(hijri.year, hijri.month),
  }
}

export function getTodayGregorian(): CalendarDate {
  const now = new Date()
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
}

export function getGregorianDateString(date: CalendarDate): string {
  return `${date.year.toString().padStart(4, '0')}-${date.month.toString().padStart(2, '0')}-${date.day.toString().padStart(2, '0')}`
}

export function parseGregorianDateString(value: string): CalendarDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null
  return { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) }
}

export function getGregorianMonthDayCount(year: number, month: number): number {
  return getGregorianMonthDays(year, month)
}
