import { BookOpen, CalendarClock, CheckCircle2, Repeat2 } from 'lucide-react'

export function UrfiInformation() {
  return (
    <section className="info-section" id="tentang">
      <div className="section-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> MEMAHAMI METODENYA</div>
          <h2>Apa itu <em>Hisab Urfi?</em></h2>
        </div>
        <p>Kalender Hijriah aritmetis yang menetapkan panjang bulan dan tahun melalui pola perhitungan tetap, bukan pengamatan hilal.</p>
      </div>
      <div className="info-grid">
        <article className="info-card info-card-featured">
          <div className="info-icon"><CalendarClock size={22} /></div>
          <span className="info-number">01 / SIKLUS</span>
          <h3>Siklus 30 tahun</h3>
          <p>Setiap siklus terdiri dari 19 tahun basitah dan 11 tahun kabisat, dengan total 10.631 hari.</p>
          <div className="cycle-visual" aria-label="Ilustrasi siklus 30 tahun">
            {Array.from({ length: 30 }, (_, index) => <span key={index} className={[2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29].includes(index + 1) ? 'leap' : ''} />)}
          </div>
          <div className="cycle-legend"><span><i className="legend-leap" /> Kabisat (11)</span><span><i /> Basitah (19)</span></div>
        </article>
        <article className="info-card">
          <div className="info-icon"><Repeat2 size={22} /></div>
          <span className="info-number">02 / TAHUN</span>
          <h3>Basitah & kabisat</h3>
          <p>Tahun basitah memiliki 354 hari. Tahun kabisat memiliki 355 hari karena Zulhijah ditetapkan 30 hari.</p>
          <div className="year-comparison"><div><strong>354</strong><small>Hari · Basitah</small></div><div className="comparison-divider" /><div><strong>355</strong><small>Hari · Kabisat</small></div></div>
        </article>
        <article className="info-card">
          <div className="info-icon"><BookOpen size={22} /></div>
          <span className="info-number">03 / KETERBUKAAN</span>
          <h3>Perhitungan transparan</h3>
          <p>Setiap tanggal dipetakan melalui Julian Day Number (JDN), sehingga tahapan perhitungan dapat diperiksa.</p>
          <div className="jdn-chip">JDN <span>→</span> Tanggal kalender</div>
        </article>
      </div>
      <div className="method-note" id="informasi"><CheckCircle2 size={18} /><p><strong>Catatan metode.</strong> Hasil Hisab Urfi merupakan hasil kalender aritmetis. Tanggalnya dapat berbeda dari kalender resmi yang ditetapkan berdasarkan rukyatul hilal atau keputusan otoritas keagamaan.</p></div>
    </section>
  )
}
