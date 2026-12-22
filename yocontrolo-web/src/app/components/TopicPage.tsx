import type { Locale } from '../i18n';
import { ArrowRight, Coffee, Pizza, CalendarDays, CirclePlay } from 'lucide-react';
import Link from './LocalizedLink';
import PageHero, { AppLink, Questions } from './PageHero';
import TopicLinks from './TopicLinks';

const topics = {
  coffee: { icon: Coffee, url: '/blog/gastos-hormiga-como-controlarlos#calculadora', es: 'Calcular mis gastos', en: 'Calculate my spending' },
  dinner: { icon: Pizza, url: '/#cena', es: 'Repartir la cena', en: 'Split the bill' },
  dates: { icon: CalendarDays, url: '/#suscripcion', es: 'Probar con una cuota', en: 'Try a subscription' },
};

type TopicCopy = {
  name: string;
  title: string;
  accent: string;
  intro: string;
  steps: readonly (readonly [string, string])[];
  questions: readonly (readonly [string, string])[];
};

export default function TopicPage({ name, path, locale, copy }: {
  name: keyof typeof topics; path: string; locale: Locale; copy: TopicCopy;
}) {
  const topic = topics[name];
  const es = locale === 'es';
  return <div className="yc-page">
    <PageHero scene={name} eyebrow={copy.name} icon={topic.icon} title={copy.title} accent={copy.accent} description={copy.intro}>
      <div className="yc-hero-links">
        <Link className="yc-button yc-button-primary" href={topic.url}><CirclePlay/>{topic[locale]}</Link>
        <Link className="yc-more" href="/gestion-finanzas-personales">{es ? 'Ver funciones' : 'Explore features'}<ArrowRight/></Link>
      </div>
    </PageHero>
    <TopicLinks locale={locale} current={path}/>
    <div className="yc-page-body">
      <section>
        <div className="yc-section-title"><h2>{es ? 'Cómo hacerlo en YoControlo' : 'How it works in YoControlo'}</h2></div>
        <div className="yc-process-grid">{copy.steps.map(([title,text],i) =>
          <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>
        )}</div>
      </section>
      <Questions title={es ? 'Preguntas frecuentes' : 'Frequently asked questions'} items={copy.questions}/>
      <section className="yc-inline-cta">
        <div>
          <h2>{es ? 'Prueba con tus números' : 'Try your own numbers'}</h2>
          <Link className="yc-more" href="/precios">{es ? 'Ver los planes' : 'Explore the plans'}<ArrowRight/></Link>
        </div>
        <AppLink locale={locale}/>
      </section>
    </div>
  </div>;
}
