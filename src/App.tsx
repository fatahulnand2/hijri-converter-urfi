import { useMemo, useState } from 'react'
import {
  ArrowDownUp,
  ArrowLeftRight,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clipboard,
  Clock3,
  Info,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { UrfiInformation } from './components/UrfiInformation'
import { Footer } from './components/Footer'
import {
  convertGregorianToHijri,
  convertHijriToGregorian,
  getGregorianDateString,
  getTodayGregorian,
  parseGregorianDateString,
} from './algorithms/converter'
import { getHijriMonthDays, HIJRI_MONTHS } from './algorithms/hijriCalendar'
import { formatGregorianDate, formatHijriDate } from './utils/dateFormatting'
import type { CalendarDate, ConversionMode, ConversionResult } from './types/calendar'

const today = getTodayGregorian()
const initialGregorian = getGregorianDateString(today)

function App() {
  const [mode, setMode] = useState<ConversionMode>('gregorian-to-hijri')
  const [gregorianInput, setGregorianInput] = useState(initialGregorian)
  const [hijriInput, setHijriInput] = useState<CalendarDate>({ year: 1447, month: 1, day: 1 })
  const [result, setResult] = useState<ConversionResult | null>(() => {
    try { return convertGregorianToHijri(today) } catch { return null }
  })
  const [error, setError] = useState('')
  const [showDetails, setShowDetails] = useState(false)
  const [copied, setCopied] = useState(false)

  const hijriDayLimit = useMemo(
    () => getHijriMonthDays(Number(hijriInput.year), Number(hijriInput.month)),
    [hijriInput.year, hijriInput.month],
  )

  function runConversion() {
    setError('')
    setCopied(false)
    try {
      const nextResult = mode === 'gregorian-to-hijri'
        ? (() => {
            const parsed = parseGregorianDateString(gregorianInput)
            if (!parsed) throw new Error('Silakan pilih tanggal Masehi yang valid.')
            return convertGregorianToHijri(parsed)
          })()
        : convertHijriToGregorian({
            year: Number(hijriInput.year),
            month: Number(hijriInput.month),
            day: Number(hijriInput.day),
          })
      setResult(nextResult)
      setShowDetails(false)
    } catch (caught) {
      setResult(null)
      setError(caught instanceof Error ? caught.message : 'Terjadi kesalahan saat melakukan konversi.')
    }
  }

  function useToday() {
    const current = getTodayGregorian()
    setMode('gregorian-to-hijri')
    setGregorianInput(getGregorianDateString(current))
    setError('')
    setResult(convertGregorianToHijri(current))
    setShowDetails(false)
  }

  function resetForm() {
    setGregorianInput('')
    setHijriInput({ year: 1447, month: 1, day: 1 })
    setResult(null)
    setError('')
    setCopied(false)
    setShowDetails(false)
  }

  function changeMode(nextMode: ConversionMode) {
    if (nextMode !== mode && result) {
      if (nextMode === 'gregorian-to-hijri') {
        setGregorianInput(getGregorianDateString(result.gregorian))
      } else {
        setHijriInput({ ...result.hijri })
      }
    }
    setMode(nextMode)
    setError('')
  }

  function swapMode() {
    if (result) {
      if (mode === 'gregorian-to-hijri') {
        setHijriInput({ ...result.hijri })
        setMode('hijri-to-gregorian')
      } else {
        setGregorianInput(getGregorianDateString(result.gregorian))
        setMode('gregorian-to-hijri')
      }
      setError('')
    } else {
      setMode(mode === 'gregorian-to-hijri' ? 'hijri-to-gregorian' : 'gregorian-to-hijri')
    }
  }

  async function copyResult() {
    if (!result) return
    const content = [
      `Hari: ${result.weekday}`,
      `Tanggal Masehi: ${formatGregorianDate(result.gregorian)}`,
      `Tanggal Hijriah: ${formatHijriDate(result.hijri)}`,
      'Metode: Hisab Urfi',
      `Status tahun Hijriah: ${result.hijriYearType}`,
      `Posisi siklus: Tahun ke-${result.hijriCyclePosition} dari 30 tahun`,
      `Julian Day Number: ${result.jdn}`,
    ].join('\n')
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setError('Browser tidak mengizinkan penyalinan otomatis. Silakan salin hasil secara manual.')
    }
  }

  const isGregorianMode = mode === 'gregorian-to-hijri'

  return (
    <div className="app-shell">
      <Header />
      <main>
        <Hero />

        <section className="converter-section" id="konversi">
          <div className="section-heading converter-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> ALAT KONVERSI</div>
              <h2>Satu tanggal, dua <em>kalender.</em></h2>
            </div>
            <p>Pilih arah konversi, masukkan tanggal, lalu dapatkan hasil beserta ringkasan dasar perhitungannya.</p>
          </div>

          <div className="converter-layout">
            <div className="converter-card">
              <div className="converter-card-top">
                <div className="converter-card-label"><span className="status-dot" /> KONVERSI KALENDER</div>
                <span className="local-badge"><Sparkles size={13} /> 100% lokal</span>
              </div>

              <div className="mode-switch" role="tablist" aria-label="Arah konversi">
                <button type="button" role="tab" aria-selected={isGregorianMode} className={isGregorianMode ? 'mode-tab active' : 'mode-tab'} onClick={() => changeMode('gregorian-to-hijri')}>
                  <span>Masehi</span><ArrowRight size={15} /><span>Hijriah</span>
                </button>
                <button type="button" role="tab" aria-selected={!isGregorianMode} className={!isGregorianMode ? 'mode-tab active' : 'mode-tab'} onClick={() => changeMode('hijri-to-gregorian')}>
                  <span>Hijriah</span><ArrowRight size={15} /><span>Masehi</span>
                </button>
              </div>

              <div className="form-heading">
                <div className="form-heading-icon"><CalendarDays size={19} /></div>
                <div><h3>{isGregorianMode ? 'Tanggal Masehi' : 'Tanggal Hijriah'}</h3><p>{isGregorianMode ? 'Pilih tanggal yang ingin dikonversi.' : 'Masukkan tanggal berdasarkan kalender Urfi.'}</p></div>
              </div>

              {isGregorianMode ? (
                <div className="field-group">
                  <label htmlFor="gregorian-date">Pilih tanggal</label>
                  <div className="date-input-wrap"><CalendarDays size={17} /><input id="gregorian-date" type="date" value={gregorianInput} onChange={(event) => setGregorianInput(event.target.value)} /></div>
                  <button className="today-link" type="button" onClick={useToday}><Clock3 size={14} /> Gunakan tanggal hari ini</button>
                </div>
              ) : (
                <div className="hijri-fields">
                  <div className="field-group field-day">
                    <label htmlFor="hijri-day">Tanggal</label>
                    <input id="hijri-day" type="number" min="1" max={hijriDayLimit || 30} value={hijriInput.day} onChange={(event) => setHijriInput((current) => ({ ...current, day: Number(event.target.value) }))} />
                  </div>
                  <div className="field-group field-month">
                    <label htmlFor="hijri-month">Bulan Hijriah</label>
                    <div className="select-wrap"><select id="hijri-month" value={hijriInput.month} onChange={(event) => setHijriInput((current) => ({ ...current, month: Number(event.target.value) }))}>{HIJRI_MONTHS.map((month, index) => <option key={month} value={index + 1}>{month}</option>)}</select><ChevronDown size={16} /></div>
                  </div>
                  <div className="field-group field-year">
                    <label htmlFor="hijri-year">Tahun</label>
                    <input id="hijri-year" type="number" min="1" max="999999" value={hijriInput.year} onChange={(event) => setHijriInput((current) => ({ ...current, year: Number(event.target.value) }))} />
                  </div>
                  <p className="field-hint">Bulan {HIJRI_MONTHS[hijriInput.month - 1] ?? 'Hijriah'} memiliki {hijriDayLimit || '—'} hari pada tahun yang dipilih.</p>
                </div>
              )}

              {error && <div className="error-message" role="alert"><Info size={16} /><span>{error}</span><button type="button" aria-label="Tutup pesan" onClick={() => setError('')}><X size={15} /></button></div>}

              <div className="form-actions">
                <button className="button button-primary" type="button" onClick={runConversion}>Konversi sekarang <ArrowRight size={17} /></button>
                <button className="button button-reset" type="button" onClick={resetForm}><RotateCcw size={15} /> Reset</button>
              </div>
              <div className="converter-footnote"><Info size={14} /> Hasil dihitung langsung di perangkat Anda, tanpa API eksternal.</div>
            </div>

            <div className="result-column">
              <div className="result-card">
                <div className="result-card-top"><span className="result-label">HASIL KONVERSI</span><span className="result-method">HISAB URFI <i /></span></div>
                {result ? (
                  <>
                    <div className="result-content">
                      <span className="result-weekday">{result.weekday}</span>
                      <div className="result-date-main">{isGregorianMode ? formatHijriDate(result.hijri) : formatGregorianDate(result.gregorian)}</div>
                      <div className="result-date-secondary">{isGregorianMode ? formatGregorianDate(result.gregorian) : formatHijriDate(result.hijri)}</div>
                    </div>
                    <div className="result-divider"><span /><span className="result-divider-star">✦</span><span /></div>
                    <div className="result-meta-grid">
                      <div><small>STATUS TAHUN</small><strong>{result.hijriYearType}</strong></div>
                      <div><small>POSISI SIKLUS</small><strong>{result.hijriCyclePosition} <span>/ 30</span></strong></div>
                      <div><small>JUMLAH HARI</small><strong>{result.hijriYearDays} <span>hari</span></strong></div>
                    </div>
                  </>
                ) : (
                  <div className="empty-result"><div className="empty-icon"><CalendarDays size={26} /></div><strong>Hasil konversi akan tampil di sini</strong><p>Masukkan tanggal dan tekan tombol konversi untuk melihat hasilnya.</p></div>
                )}
                <div className="result-actions">
                  <button type="button" className="result-action-primary" onClick={copyResult} disabled={!result}>{copied ? <Check size={15} /> : <Clipboard size={15} />}{copied ? 'Tersalin' : 'Salin hasil'}</button>
                  <button type="button" className="result-action-secondary" onClick={swapMode}><ArrowLeftRight size={15} /> Tukar arah</button>
                </div>
              </div>

              <div className="detail-card">
                <button type="button" className="detail-toggle" onClick={() => setShowDetails((current) => !current)} aria-expanded={showDetails}>
                  <span><span className="detail-icon"><Info size={16} /></span><span><strong>Detail perhitungan</strong><small>Lihat dasar matematis hasil konversi</small></span></span>
                  <ChevronDown className={showDetails ? 'chevron-open' : ''} size={18} />
                </button>
                {showDetails && result && (
                  <div className="detail-content">
                    <div className="detail-row"><span>Tanggal Masehi</span><strong>{formatGregorianDate(result.gregorian)}</strong></div>
                    <div className="detail-row"><span>Tanggal Hijriah</span><strong>{formatHijriDate(result.hijri)}</strong></div>
                    <div className="detail-row"><span>Julian Day Number</span><strong className="mono">{result.jdn.toLocaleString('id-ID')}</strong></div>
                    <div className="detail-row"><span>Epoch kalender</span><strong>JDN {1948440}</strong></div>
                    <div className="detail-row"><span>Tahun Hijriah</span><strong>{result.hijriYearType} · {result.hijriYearDays} hari</strong></div>
                    <div className="detail-row"><span>Hari pada bulan</span><strong>{result.hijriMonthDays} hari</strong></div>
                    <div className="detail-row"><span>Posisi siklus 30 tahun</span><strong>Tahun ke-{result.hijriCyclePosition}</strong></div>
                    <div className="detail-formula"><span>METODE</span><code>JDN → Kalender Gregorian / Hijriah Urfi</code></div>
                  </div>
                )}
                {showDetails && !result && <p className="detail-empty">Lakukan konversi terlebih dahulu untuk melihat detail perhitungan.</p>}
              </div>
            </div>
          </div>
          <div className="converter-assurance"><span><Check size={14} /> Siklus 30 tahun</span><span><Check size={14} /> 11 tahun kabisat</span><span><Check size={14} /> Berbasis JDN</span><span><Check size={14} /> Tanpa API eksternal</span></div>
        </section>

        <UrfiInformation />

        <section className="closing-banner">
          <div className="closing-decoration">✧</div>
          <div><span className="eyebrow">HITUNGAN YANG TERBUKA</span><h2>Kenali tanggalnya.<br /><em>Pahami perhitungannya.</em></h2></div>
          <a href="#konversi" className="button button-gold">Coba konversi <ArrowDownUp size={16} /></a>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
