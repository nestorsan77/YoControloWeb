import Link from 'next/link';
import { ArrowLeft, PawPrint } from 'lucide-react';
import { display } from './display';
import './globals.css';
import PageHero from './components/PageHero';

export default function GlobalNotFound() {
  return <html lang="es"><body className={display.variable}>
    <main className="yc-page yc-lost">
      <PageHero scene="story" eyebrow="Error 404" icon={PawPrint} title="Se perdió" accent="la pista." description="Esta página no existe en YoControlo.">
        <div className="yc-hero-links">
          <Link className="yc-button yc-button-primary" href="/"><ArrowLeft/>Volver al inicio</Link>
          <Link className="yc-more" lang="en" href="/en">Home in English</Link>
        </div>
      </PageHero>
    </main>
  </body></html>;
}
