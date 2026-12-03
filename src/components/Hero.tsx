import { ArrowDown, CalendarDays, MoonStar, Sparkles } from 'lucide-react'

export function Hero() {
  return (
    <section className="hero" id="beranda">
      <div className="hero-pattern" aria-hidden="true" />
      <div className="hero-content">
        <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> KALENDER ISLAM · HISAB URFI</div>
        <h1>Menjembatani dua<br /><em>sistem waktu.</em></h1>
        <p className="hero-description">Konversi kalender Hijriah dan Masehi dengan perhitungan Hisab Urfi yang praktis, transparan, dan dapat ditelusuri secara matematis.</p>
        <div className="hero-actions">
          <a href="#konversi" className="button button-gold">Mulai konversi <ArrowDown size={16} /></a>
          <span className="hero-note"><Sparkles size={15} /> Tanpa API eksternal</span>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="hero-star star-one">✦</div>
        <div className="hero-star star-two">✧</div>
        <div className="moon-disc"><MoonStar size={104} strokeWidth={0.8} /></div>
        <div className="floating-date floating-date-top"><span>HIJRI</span><strong>١٤٤٧</strong><small>1447 H</small></div>
        <div className="floating-date floating-date-bottom"><CalendarDays size={17} /><span>GREGORIAN</span><strong>2025</strong></div>
        <div className="hero-art-caption">30 YEAR CYCLE <span>•</span> 10,631 DAYS</div>
      </div>
      <div className="hero-bottomline"><span>01 / 03</span><span>HITUNG · PAHAMI · TELUSURI</span><span className="scroll-indicator">SCROLL <ArrowDown size={13} /></span></div>
    </section>
  )
}
