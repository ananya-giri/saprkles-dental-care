import type { Metadata } from 'next';
import './globals.css';
import LoopVideo from '@/components/LoopVideo';
import NavLinks from '@/components/NavLinks';
import Dynamics from '@/components/Dynamics';

export const metadata: Metadata = {
  title: 'Sparkles Dental Care · Ahmedabad',
  description:
    'Sparkles Dental Care, Ahmedabad — orthodontist-led dental clinic for braces, implants, whitening and complete family dentistry. Book on WhatsApp: +91 94265 89500.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Outfit:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LoopVideo src="/videos/hero.mp4.b64" poster="/images/hero.webp.b64" label="Sparkles Dental Care clinic" className="bgvid" />
        <div className="bgoverlay" />
        <nav>
          <a className="logo" href="/">Sparkles<span>Dental Care</span></a>
          <NavLinks />
          <a className="pill jiggle-me" href="/book">Book Appointment</a>
        </nav>
        {children}
        <footer>
          <div>
            <a className="logo" href="/">Sparkles<span>Dental Care</span></a>
            <p style={{ marginTop: 14 }}>
              Orthodontist-led dental care in Ahmedabad. Braces, implants, whitening and
              complete family dentistry — with instant booking and WhatsApp reminders.
            </p>
          </div>
          <div>
            <p><b>Call / WhatsApp</b><br /><a href="tel:+919426589500">+91 94265 89500</a></p>
            <p style={{ marginTop: 12 }}>57 Google reviews<br />Ahmedabad, Gujarat</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <a className="pill jiggle-me" href="/book">Book Appointment</a>
            <a className="pill ghost jiggle-me" href="https://wa.me/919426589500" target="_blank" rel="noreferrer">Book on WhatsApp</a>
          </div>
        </footer>
        <div className="bottombar">
          <a className="pill ghost" href="tel:+919426589500">Call us</a>
          <a className="pill jiggle-me" href="/book">Book appointment</a>
        </div>
        <Dynamics />
      </body>
    </html>
  );
}
