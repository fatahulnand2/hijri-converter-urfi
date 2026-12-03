import { describe, expect, it } from 'vitest'
import { convertGregorianToHijri, convertHijriToGregorian } from '../converter'
import { HIJRI_LEAP_YEARS_IN_CYCLE, getHijriMonthDays, getHijriYearStartJDN, hijriToJDN, isHijriLeapYear, jdnToHijri } from '../hijriCalendar'
import { gregorianToJDN, getDayOfWeek, ISLAMIC_EPOCH_JDN, jdnToGregorian } from '../julianDay'

const leapYears = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29]

describe('Hisab Urfi — epoch and cycle', () => {
  it('maps 1 Muharam 1 H to 19 July 622 Gregorian, Friday', () => {
    const jdn = hijriToJDN(1, 1, 1)
    expect(jdn).toBe(1948440)
    expect(jdn).toBe(ISLAMIC_EPOCH_JDN)
    expect(jdnToGregorian(jdn)).toEqual({ year: 622, month: 7, day: 19 })
    expect(getDayOfWeek(jdn)).toBe('Jumat')
  })

  it('uses exactly 11 leap years and 19 common years in a 30-year cycle', () => {
    expect(HIJRI_LEAP_YEARS_IN_CYCLE).toEqual(leapYears)
    expect(leapYears.filter((year) => isHijriLeapYear(year))).toHaveLength(11)
    expect(Array.from({ length: 30 }, (_, index) => index + 1).filter((year) => !isHijriLeapYear(year))).toHaveLength(19)
    expect(getHijriYearStartJDN(31) - getHijriYearStartJDN(1)).toBe(10631)
  })

  it('assigns the correct number of days to common and leap years', () => {
    expect(getHijriMonthDays(1446, 12)).toBe(29)
    expect(getHijriMonthDays(1447, 12)).toBe(30)
    expect(getHijriYearStartJDN(1447 + 1) - getHijriYearStartJDN(1447)).toBe(355)
  })
})

describe('Gregorian and Hijri conversion', () => {
  it('maps 1 Muharam 1447 H to 27 June 2025 Gregorian', () => {
    const jdn = hijriToJDN(1447, 1, 1)
    expect(jdn).toBe(gregorianToJDN(2025, 6, 27))
    expect(jdnToGregorian(jdn)).toEqual({ year: 2025, month: 6, day: 27 })
    expect(getDayOfWeek(jdn)).toBe('Jumat')
  })

  it('converts Gregorian to Hijri and back without changing the date', () => {
    const source = { year: 2025, month: 6, day: 27 }
    const hijri = convertGregorianToHijri(source).hijri
    expect(hijri).toEqual({ year: 1447, month: 1, day: 1 })
    expect(convertHijriToGregorian(hijri).gregorian).toEqual(source)
  })

  it('converts Hijri to Gregorian and back without changing the date', () => {
    const source = { year: 1447, month: 9, day: 17 }
    const gregorian = convertHijriToGregorian(source).gregorian
    expect(convertGregorianToHijri(gregorian).hijri).toEqual(source)
  })

  it('converts JDN to Hijri correctly at a year boundary', () => {
    const nextYearStart = getHijriYearStartJDN(1448)
    expect(jdnToHijri(nextYearStart)).toEqual({ year: 1448, month: 1, day: 1 })
    expect(jdnToHijri(nextYearStart - 1)).toEqual({ year: 1447, month: 12, day: 30 })
  })
})

 describe('input validation', () => {
  it('rejects 30 Zulhijah in a common year', () => {
    expect(() => hijriToJDN(1446, 12, 30)).toThrow('Zulhijah pada tahun basitah hanya memiliki 29 hari')
  })

  it('accepts 30 Zulhijah in a leap year', () => {
    expect(hijriToJDN(1447, 12, 30)).toBeGreaterThan(0)
  })

  it('rejects invalid Gregorian dates', () => {
    expect(() => convertGregorianToHijri({ year: 2025, month: 2, day: 29 })).toThrow('Februari 2025 memiliki 28 hari')
    expect(() => convertGregorianToHijri({ year: 2024, month: 2, day: 29 })).not.toThrow()
  })

  it('rejects Gregorian dates before the supported epoch', () => {
    expect(() => convertGregorianToHijri({ year: 622, month: 7, day: 18 })).toThrow('sebelum 19 Juli 622 M')
  })
})
