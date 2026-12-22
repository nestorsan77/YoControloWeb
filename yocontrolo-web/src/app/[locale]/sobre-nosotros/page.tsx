import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, Eye, Heart, PawPrint, ShieldCheck } from 'lucide-react';
import { pageMetadata } from '@/app/seo';
import Link from '@/app/components/LocalizedLink';
import PageHero from '@/app/components/PageHero';
import { getLocale } from '@/app/i18n.server';

const content = {
  es: {
    metadata: ['Sobre nosotros', 'Conoce la historia de YoControlo, sus principios y al Gato Custodio.'],
    hero: ['Sobre nosotros', 'Tus cuentas,', 'a tu manera.', 'La nómina en un banco, los ahorros en otro y un billete en la cartera. Creamos YoControlo para poder responder a una pregunta sencilla. ¿Cuánto tengo en total?'],
    cat: 'El Gato Custodio',
    story: ['De los reels a la app', 'A Dani también le pasa.', 'Paga la cena de todos, se olvida de cancelar una suscripción y, cuando llega el finde, se pregunta dónde se ha ido el dinero.', 'Dani es el protagonista de nuestros reels. El Gato Custodio lo acompaña en cada historia. En la app, el gato te recuerda que tú decides qué apuntar y qué hacer con tu dinero.', 'Jugar con las cuentas de Dani'],
    principles: [
      ['Todo a la vista', 'Cuentas, efectivo y gastos compartidos en un mismo lugar. Tú eliges cuánto detalle necesitas.'],
      ['Tú decides', 'Registras los datos que quieres compartir con la app. Tus claves bancarias se quedan contigo.'],
      ['Hablamos claro', 'Si una función todavía está en desarrollo, te lo contamos antes de que elijas un plan.'],
    ],
    cta: ['¿Qué te pasa a ti?', 'Cuéntanos qué parte de llevar tus cuentas te cuesta más.', 'Compartir mi idea'],
  },
  en: {
    metadata: ['About us', 'Meet the Guardian Cat and learn why we built YoControlo and what we stand for.'],
    hero: ['About us', 'Your money,', 'your way.', 'A salary in one bank, savings in another and a note in your wallet. We built YoControlo to answer a simple question. How much do I have in total?'],
    cat: 'The Guardian Cat',
    story: ['From reels to the app', 'It happens to Dani, too.', 'He pays for everyone’s dinner, forgets to cancel a subscription and wonders where his money went by the weekend.', 'Dani is the main character in our reels. The Guardian Cat tags along in each story. In the app, the cat reminds you that you decide what to log and how to use your money.', 'Explore Dani’s expenses'],
    principles: [
      ['See the whole picture', 'Accounts, cash and shared expenses live in one place. You choose how much detail you need.'],
      ['Stay in control', 'You decide what to record. Your bank login stays with you.'],
      ['Plain language', 'If a feature is still in development, we tell you before you choose a plan.'],
    ],
    cta: ['What about you?', 'Tell us which part of tracking your money gives you the most trouble.', 'Share my idea'],
  },
} as const;

const icons = [Eye, ShieldCheck, Heart];
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const copy = content[locale];
  return pageMetadata('/sobre-nosotros', locale, copy.metadata[0], copy.metadata[1]);
}

export default async function AboutPage({ params }: Props) {
  const copy = content[await getLocale(params)];
  return <div className="yc-page">
    <PageHero scene="story" eyebrow={copy.hero[0]} icon={PawPrint} title={copy.hero[1]} accent={copy.hero[2]} description={copy.hero[3]}>
      <span className="yc-cat-caption"><PawPrint/>{copy.cat}</span>
    </PageHero>
    <div className="yc-page-body">
      <section className="yc-origin-story">
        <Image src="/brand/dani.svg" width={640} height={540} unoptimized alt=""/>
        <div>
          <span className="yc-eyebrow">{copy.story[0]}</span><h2>{copy.story[1]}</h2>
          <p>{copy.story[2]}</p><p>{copy.story[3]}</p>
          <Link className="yc-more" href="/#demo">{copy.story[4]}<ArrowRight/></Link>
        </div>
      </section>
      <div className="yc-process-grid">{copy.principles.map(([title,text],i) => {
        const Icon = icons[i];
        return <article key={title}><span><Icon/></span><h2>{title}</h2><p>{text}</p></article>;
      })}</div>
      <section className="yc-inline-cta">
        <div><h2>{copy.cta[0]}</h2><p>{copy.cta[1]}</p></div>
        <Link className="yc-button yc-button-primary" href="/contacto#escribir">{copy.cta[2]}<ArrowRight/></Link>
      </section>
    </div>
  </div>;
}
