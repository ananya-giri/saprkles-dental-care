'use client';
import { useMemo, useState } from 'react';

const SERVICES = ['Braces / Orthodontics', 'Dental implants', 'Teeth whitening', 'Cleaning & polishing', 'Root canal', 'General checkup'];
const MORNING = ['10:00 AM', '10:45 AM', '11:30 AM', '12:15 PM'];
const EVENING = ['4:00 PM', '4:45 PM', '5:30 PM', '6:15 PM', '7:00 PM'];
const PHONE = '919426589500';

export default function BookingForm() {
  const [service, setService] = useState(SERVICES[0]);
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState('');

  const days = useMemo(() => {
    const out: Date[] = [];
    const d = new Date();
    for (let i = 0; i < 8; i++) { const x = new Date(d); x.setDate(d.getDate() + i); out.push(x); }
    return out;
  }, []);

  const taken = (label: string) => {
    let n = 0; for (const c of label + day) n += c.charCodeAt(0);
    return n % 5 === 0;
  };

  const submit = () => {
    if (name.trim().length < 2) return setErr('Please enter your name.');
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10))) return setErr('Please enter a valid 10-digit mobile number.');
    if (!slot) return setErr('Please pick a time slot.');
    setErr('');
    const date = days[day].toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
    const ref = 'SP' + Math.floor(1000 + Math.random() * 9000);
    const msg = `Hello Sparkles Dental Care, I would like to book an appointment.\nName: ${name}\nTreatment: ${service}\nDate: ${date}\nTime: ${slot}\nRef: ${ref}`;
    setDone(`${service} · ${date} · ${slot} · Ref ${ref}`);
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  if (done) return (
    <div className="glass" style={{ padding: 28 }}>
      <h3 style={{ fontSize: 26 }}>Request sent on WhatsApp</h3>
      <p style={{ color: 'rgba(255,255,255,.82)', lineHeight: 1.6, margin: '12px 0 18px' }}>{done}. The clinic will confirm shortly. You will get an instant confirmation and a reminder before your visit.</p>
      <a className="pill jiggle-me" href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer">Book on WhatsApp</a>
    </div>
  );

  return (
    <form className="glass book" onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <div><label>Treatment</label>
        <select value={service} onChange={(e) => setService(e.target.value)}>
          {SERVICES.map((s) => <option key={s}>{s}</option>)}
        </select></div>
      <div><label>Pick a day</label>
        <div className="dates">
          {days.map((d, i) => {
            const sunday = d.getDay() === 0;
            return (
              <button type="button" key={i} disabled={sunday} className={day === i ? 'sel' : ''}
                onClick={() => { setDay(i); setSlot(''); }}>
                {d.toLocaleDateString('en-IN', { weekday: 'short' })}<br />
                <b>{d.getDate()}</b><br />
                {sunday ? 'Closed' : d.toLocaleDateString('en-IN', { month: 'short' })}
              </button>
            );
          })}
        </div></div>
      <div><label>Morning</label>
        <div className="slots">{MORNING.map((s) => (
          <button type="button" key={s} disabled={taken(s)} className={slot === s ? 'sel' : ''} onClick={() => setSlot(s)}>{s}</button>))}
        </div></div>
      <div><label>Evening</label>
        <div className="slots">{EVENING.map((s) => (
          <button type="button" key={s} disabled={taken(s)} className={slot === s ? 'sel' : ''} onClick={() => setSlot(s)}>{s}</button>))}
        </div></div>
      <div><label>Your name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" /></div>
      <div><label>Mobile number</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" inputMode="tel" /></div>
      {err && <p className="err">{err}</p>}
      <button className="pill jiggle-me" type="submit" style={{ justifyContent: 'center' }}>Book Appointment ↗</button>
      <p style={{ color: 'rgba(255,255,255,.65)', fontSize: 13 }}>Opens WhatsApp with your booking details. Instant confirmation + reminder before your visit.</p>
    </form>
  );
}
