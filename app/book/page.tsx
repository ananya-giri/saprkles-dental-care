import LoopVideo from '@/components/LoopVideo';
import BookingForm from '@/components/BookingForm';

export const metadata = { title: 'Book · Sparkles Dental Care' };

export default function Page() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">Book a visit</p>
        <h1 data-stagger>Thirty seconds to <span style={{ color: 'var(--apricot)' }}>booked.</span></h1>
      </header>
      <main className="wrap">
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', alignItems: 'start' }}>
          <BookingForm />
          <div style={{ display: 'grid', gap: 18 }}>
            <article className="glass card rv">
              <div className="ph">
                <LoopVideo src="/videos/reception.mp4.b64" poster="/images/reception.webp.b64" label="Sparkles reception" />
              </div>
              <div className="bd">
                <span className="sub">Sparkles Dental Care · Ahmedabad</span>
                <h3>57 Google reviews</h3>
                <p>Orthodontist-led clinic for braces, implants, whitening and family dentistry.</p>
                <p style={{ marginTop: 12 }}>
                  <a href="tel:+919426589500"><b>+91 94265 89500</b></a>
                </p>
              </div>
            </article>
            <div className="glass step rv">
              <h3>What happens next</h3>
              <p>1 · Instant WhatsApp confirmation<br />2 · Reminder 24 hours before, with directions<br />3 · Walk in — your records are already ready</p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
                <a className="pill ghost" href="tel:+919426589500">Call the clinic</a>
                <a className="pill jiggle-me" href="https://wa.me/919426589500" target="_blank" rel="noreferrer">Book on WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
