export interface CalendarDate {
  year: number
  month: number
  day: number
}

export interface ConversionResult {
  gregorian: CalendarDate
  hijri: CalendarDate
  jdn: number
  weekday: string
  hijriLeapYear: boolean
  hijriYearType: 'Kabisat' | 'Basitah'
  hijriCyclePosition: number
  hijriYearDays: number
  hijriMonthDays: number
}

export type ConversionMode = 'gregorian-to-hijri' | 'hijri-to-gregorian'
