import LoopVideo from '@/components/LoopVideo';

const MARQUEE = ['Braces', 'Implants', 'Whitening', 'Root Canal', 'Cleaning', 'Kids Dentistry', 'Aligners', 'Crowns'];

export default function Page() {
  return (
    <>
      <section className="hero">
        <div className="sign">Sparkles<small>Dental Care · Ahmedabad</small></div>
        <p className="eyebrow">Orthodontist-led · 57 Google reviews</p>
        <h1 data-stagger>
          Smiles<br />start<br /><span className="shine-word">here.</span>
        </h1>
        <p>
          Braces, implants and complete family dentistry in a calm bright white clinic.
          Book in under 30 seconds, get instant WhatsApp confirmation and a reminder
          before your visit.
        </p>
        <div className="hero-cta">
          <a className="pill jiggle-me" href="/book">Book Appointment ↗</a>
          <a className="pill ghost" href="/treatments">Explore treatments</a>
        </div>
      </section>

      <main className="wrap">
        <div className="facts">
          <div className="glass fact rv tilt">
            <div className="ph"><LoopVideo src="/videos/ortho.mp4.b64" poster="/images/ortho.webp.b64" label="Braces check" /></div>
            <div className="bd"><b>Braces first</b><span>Orthodontist-led smile alignment — braces and aligners planned around your face, not just your teeth.</span></div>
          </div>
          <div className="glass fact rv tilt">
            <div className="ph"><LoopVideo src="/videos/smile-whitening.mp4.b64" poster="/images/smile-whitening.webp.b64" label="Bright smile" /></div>
            <div className="bd"><b>57 reviews</b><span>Patients across Ahmedabad trust Sparkles on Google — and keep coming back every six months.</span></div>
          </div>
          <div className="glass fact rv tilt">
            <div className="ph"><LoopVideo src="/videos/reception.mp4.b64" poster="/images/reception.webp.b64" label="Clinic reception" /></div>
            <div className="bd"><b>30-second booking</b><span>Pick a slot on your phone, confirm on WhatsApp, walk in. No waiting-room queues.</span></div>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div>
            {[...MARQUEE, ...MARQUEE].map((m, i) => (i % 2 ? <span key={i}>{m} ✦</span> : <b key={i}>{m} ✦</b>))}
          </div>
        </div>

        <div className="stage rv">
          <LoopVideo src="/videos/dentist.mp4.b64" poster="/images/dentist.webp.b64" label="Dentist treating a patient" />
          <div className="scrim" />
          <div className="glass panel">
            <p className="eyebrow">Every smile.</p>
            <h2>Gentle hands, honest plans</h2>
            <p>Digital records, clear treatment plans and 6-month recall reminders — so small problems never become big ones.</p>
            <a className="pill" href="/smile">Visit the Smile Studio ↗</a>
          </div>
        </div>

        <div className="glass next-cta rv">
          <h2>See every treatment</h2>
          <a className="pill jiggle-me" href="/treatments">Treatments ↗</a>
        </div>
      </main>
    </>
  );
}
