import { CalendarDays, Menu, MoonStar } from 'lucide-react'

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#beranda" aria-label="Hijri Converter beranda">
        <span className="brand-mark"><CalendarDays size={21} strokeWidth={1.8} /><MoonStar className="brand-moon" size={11} /></span>
        <span className="brand-copy"><strong>hijri<span>.</span></strong><small>URFI CALENDAR</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Navigasi utama">
        <a className="active" href="#beranda">Beranda</a>
        <a href="#konversi">Konversi</a>
        <a href="#tentang">Tentang Hisab Urfi</a>
        <a href="#informasi">Informasi</a>
      </nav>
      <a className="header-cta" href="#konversi">Mulai konversi <span>↗</span></a>
      <button className="mobile-menu" type="button" aria-label="Menu navigasi" onClick={() => document.getElementById('konversi')?.scrollIntoView({ behavior: 'smooth' })}>
        <Menu size={22} />
      </button>
    </header>
  )
}
