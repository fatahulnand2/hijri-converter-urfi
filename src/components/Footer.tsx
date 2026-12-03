import { CalendarDays, ArrowUpRight } from 'lucide-react'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><span className="footer-mark"><CalendarDays size={19} /></span><div><strong>hijri<span>.</span></strong><small>URFI CALENDAR</small></div></div>
        <p>Memahami pertemuan kalender Hijriah dan Masehi melalui perhitungan yang terbuka dan terukur.</p>
        <a className="back-top" href="#beranda">Kembali ke atas <ArrowUpRight size={15} /></a>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Hijri Converter. Hisab Urfi.</span><span className="footer-method">ALGORITHMIC CALENDAR <i /> NO EXTERNAL API</span></div>
    </footer>
  )
}
