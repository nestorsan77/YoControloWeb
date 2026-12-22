import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Plus } from 'lucide-react';
import Link from './LocalizedLink';
import Scene, { type SceneName } from './Scene';
import type { Locale } from '../i18n';
import '../sections.css';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  icon: LucideIcon;
  scene?: SceneName;
  children?: ReactNode;
};

export default function PageHero({ eyebrow, title, accent, description, icon: Icon, scene, children }: PageHeroProps) {
  return <section className={`yc-page-hero ${scene ? 'has-art' : ''}`}>
    <div>
      <span className="yc-eyebrow"><Icon />{eyebrow}</span>
      <h1>{title}{accent && <> <span>{accent}
        <svg viewBox="0 0 400 28" aria-hidden="true" preserveAspectRatio="none">
          <path fill="#ffbf3e" d="M4 19C95-4 326-4 397 12Q403 18 394 19C276 7 125 10 6 27Q-3 27 4 19Z"/>
        </svg>
      </span></>}</h1>
      <p>{description}</p>
      {children}
    </div>
    {scene && <Scene name={scene}/>}
  </section>;
}

export function Questions({ title, items }: { title: string; items: readonly (readonly [string, string, string?, string?])[] }) {
  return <section className="yc-answers">
    <h2>{title}</h2>
    <div>{items.map(([question, answer, url, label]) => <details key={question}>
      <summary>{question}<Plus aria-hidden="true"/></summary>
      <p>{answer}</p>
      {url && <Link className="yc-more" href={url}>{label}<ArrowRight/></Link>}
    </details>)}</div>
  </section>;
}

export function AppLink({ locale }: { locale: Locale }) {
  return <a className="yc-button yc-button-primary" href="https://app.yocontrolo.net/">
    {locale === 'es' ? 'Empezar gratis' : 'Start for free'}<ArrowRight/>
  </a>;
}
