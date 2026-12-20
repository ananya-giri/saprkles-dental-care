import LoopVideo from '@/components/LoopVideo';

export const metadata = { title: 'Smile Studio · Sparkles Dental Care' };

const STEPS = [
  ['01', 'Consult', 'Digital scan, photos and an honest plan with timelines and costs upfront.'],
  ['02', 'Align / Implant', 'Braces, aligners or implant placement — gentle, planned, reviewed monthly.'],
  ['03', 'Finish', 'Crown, retainer or final polish. Your new smile, checked from every angle.'],
  ['04', 'Recall', 'WhatsApp reminders every six months so the result stays perfect for years.'],
];

export default function Page() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">Smile Studio</p>
        <h1 data-stagger>Earn every <span style={{ color: 'var(--apricot)' }}>smile.</span></h1>
      </header>
      <main className="wrap">
        <div className="stage rv">
          <LoopVideo src="/videos/ortho.mp4.b64" poster="/images/ortho.webp.b64" label="Braces smile" />
          <div className="scrim" />
          <div className="glass panel">
            <p className="eyebrow">Orthodontics</p>
            <h2>Braces that fit your life</h2>
            <p>Metal, ceramic or clear aligners — planned by an orthodontist, reviewed every month, finished with retainers that hold the result.</p>
            <a className="pill jiggle-me" href="/book">Book a braces consult ↗</a>
          </div>
        </div>

        <div className="journey">
          {STEPS.map(([n, title, text]) => (
            <div className="glass step rv tilt" key={n}>
              <div className="num">{n}</div>
              <h3 style={{ marginTop: 8 }}>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <div className="stage rv" style={{ marginTop: 18 }}>
          <LoopVideo src="/videos/implant.mp4.b64" poster="/images/implant.webp.b64" label="Dental implant consult" />
          <div className="scrim" />
          <div className="glass panel">
            <p className="eyebrow">Implants</p>
            <h2>A tooth that feels like yours</h2>
            <p>Consult → implant → crown → recall. One clear plan, digital records, and reminders at every step.</p>
            <a className="pill" href="/treatments">See all treatments ↗</a>
          </div>
        </div>

        <div className="glass next-cta rv">
          <h2>Start your smile journey</h2>
          <a className="pill jiggle-me" href="/book">Book Appointment ↗</a>
        </div>
      </main>
    </>
  );
}
