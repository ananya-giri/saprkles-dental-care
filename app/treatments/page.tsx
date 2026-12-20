import LoopVideo from '@/components/LoopVideo';

export const metadata = { title: 'Treatments · Sparkles Dental Care' };

const TREATMENTS = [
  { v: 'ortho', sub: 'Orthodontics', title: 'Braces & aligners', text: 'Straighten crowded, spaced or crooked teeth with an orthodontist-led plan and monthly reviews.' },
  { v: 'implant', sub: 'Implantology', title: 'Dental implants', text: 'Permanent, natural-feeling replacements — consult, implant, crown, then 6-month recall care.' },
  { v: 'smile-whitening', sub: 'Cosmetic', title: 'Teeth whitening', text: 'A brighter smile in one sitting, safely matched to your natural shade.' },
  { v: 'dentist', sub: 'General', title: 'Cleaning & checkup', text: 'Scaling, polishing and a full oral review every six months to catch problems early.' },
  { v: 'hero', sub: 'Endodontics', title: 'Root canal', text: 'Painless single-visit root canal treatment with digital records and follow-up reminders.' },
  { v: 'reception', sub: 'Family', title: 'Kids & family care', text: 'Gentle first visits, fluoride, sealants and family appointments booked together on WhatsApp.' },
];

const GROWTH = [
  ['01', 'Mobile website & instant booking', 'Patients book in under 30 seconds, 24/7, straight from their phone.'],
  ['02', 'Google Business Profile upkeep', 'Website and Book buttons on the Google listing, reviews answered, photos fresh.'],
  ['03', 'Social media content', 'High-engagement smile stories, braces journeys and clinic reels every week.'],
  ['04', 'Enquiry follow-up pipeline', 'Every enquiry tracked in a CRM — no lead left waiting, no patient forgotten.'],
  ['05', 'WhatsApp reminders', 'Instant confirmation, a reminder 24 hours before, and directions to the clinic.'],
  ['06', 'Clinic software consulting', 'Digital records, e-prescriptions, treatment plans and 6-month recall alerts.'],
];

export default function Page() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">Treatments</p>
        <h1 data-stagger>Every smile, <span style={{ color: 'var(--apricot)' }}>sorted.</span></h1>
      </header>
      <main className="wrap">
        <div className="grid">
          {TREATMENTS.map((t) => (
            <article className="glass card rv tilt" key={t.title}>
              <div className="ph">
                <LoopVideo src={`/videos/${t.v}.mp4.b64`} poster={`/images/${t.v}.webp.b64`} label={t.title} />
              </div>
              <div className="bd">
                <span className="sub">{t.sub}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </article>
          ))}
        </div>

        <header className="page-head" style={{ padding: '70px 0 34px' }}>
          <p className="eyebrow">The Sparkles system</p>
          <h1 data-stagger style={{ fontSize: 'clamp(30px,4.6vw,54px)' }}>Get patients · Grow trust · Manage seamlessly</h1>
        </header>
        <div className="grid">
          {GROWTH.map(([n, title, text]) => (
            <article className="glass card rv tilt" key={n}>
              <div className="bd" style={{ paddingTop: 26 }}>
                <div className="num">{n}</div>
                <h3 style={{ marginTop: 10 }}>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="glass next-cta rv">
          <h2>Ready when you are</h2>
          <a className="pill jiggle-me" href="/book">Book Appointment ↗</a>
        </div>
      </main>
    </>
  );
}
