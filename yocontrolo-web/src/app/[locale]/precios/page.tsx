import type { Metadata } from 'next';
import { Check, Crown, Heart, ShieldCheck, Tag } from 'lucide-react';
import { pageMetadata } from '@/app/seo';
import PageHero, { AppLink, Questions } from '@/app/components/PageHero';
import { getLocale } from '@/app/i18n.server';

const content = {
  es: {
    metadata: ['Planes y precios', 'Empieza gratis con YoControlo y conoce los planes sin anuncios y Pro que estamos preparando.'],
    hero: ['Planes y precios', 'Empieza', 'gratis.', 'Lleva tus cuentas sin tarjeta de crédito ni cuotas mensuales. Los dos planes de pago aún están en preparación.'],
    plans: [
      { name: 'Gratis', price: '0 €', status: 'Disponible', note: 'Sin cuota mensual', text: 'Para llevar tus cuentas del día a día y organizar los planes en grupo.', features: ['Cuentas y movimientos', 'Calendario, gastos fijos y deudas', 'Resumen y evolución', 'Gastos compartidos', 'Sincronización entre dispositivos'] },
      { name: 'Sin anuncios', price: '4,99 €', status: 'En preparación', note: 'Pago único previsto', text: 'Para quienes quieren apoyar el proyecto y usar la app sin publicidad.', features: ['Todo el plan Gratis', 'Sin espacios publicitarios', 'Una sola compra', 'Precio adaptado por país al lanzarse'] },
      { name: 'Pro', price: 'Por definir', status: 'En estudio', note: 'Precio pendiente', text: 'Estamos estudiando qué herramientas avanzadas podrían ayudarte a entender mejor tus gastos.', features: ['Todo el plan Sin anuncios', 'Funciones avanzadas por concretar'] },
    ],
    title: 'Antes de elegir',
    questions: [
      ['¿Qué pasa después del primer mes?', 'Puedes seguir usando el plan Gratis. No es un periodo de prueba y no necesitas añadir un método de pago.'],
      ['¿Puedo comprar ya el plan Sin anuncios?', 'Todavía no. Los 4,99 € son el precio previsto. Publicaremos el importe definitivo para cada país antes de habilitar la compra.'],
      ['¿Cuándo estará disponible Pro?', 'Aún no hay fecha de lanzamiento. Publicaremos las ventajas y el precio antes de abrir las compras.'],
    ],
  },
  en: {
    metadata: ['Plans and pricing', 'Start using YoControlo for free and explore the ad-free and Pro plans we are preparing.'],
    hero: ['Plans and pricing', 'Start for', 'free.', 'Track your money without a credit card or a monthly fee. Both paid options are still in the works.'],
    plans: [
      { name: 'Free', price: '€0', status: 'Available', note: 'No monthly fee', text: 'For keeping track of daily expenses and splitting costs with friends.', features: ['Accounts and transactions', 'Calendar, bills and debts', 'Overview and trends', 'Shared expenses', 'Sync across devices'] },
      { name: 'Ad-free', price: '€4.99', status: 'In progress', note: 'Planned one-time payment', text: 'For people who want to support the project and use the app without ads.', features: ['Everything in Free', 'No advertising spaces', 'One purchase', 'Local pricing at launch'] },
      { name: 'Pro', price: 'To be set', status: 'In review', note: 'Pricing pending', text: 'We’re exploring advanced tools to help you better understand your spending.', features: ['Everything in Ad-free', 'Advanced features to be confirmed'] },
    ],
    title: 'Before you choose',
    questions: [
      ['What happens after the first month?', 'You can keep using the Free plan. There’s no trial period and you don’t need to add a payment method.'],
      ['Can I buy Ad-free now?', 'Not yet. €4.99 is the planned price. We’ll confirm prices by country before opening purchases.'],
      ['When will Pro be available?', 'There’s no launch date yet. We’ll publish the benefits and pricing before opening purchases.'],
    ],
  },
} as const;

const icons = [Heart, ShieldCheck, Crown];
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const copy = content[locale];
  return pageMetadata('/precios', locale, copy.metadata[0], copy.metadata[1]);
}

export default async function PricingPage({ params }: Props) {
  const locale = await getLocale(params);
  const copy = content[locale];
  return <div className="yc-page yc-pricing">
    <PageHero eyebrow={copy.hero[0]} icon={Tag} title={copy.hero[1]} accent={copy.hero[2]} description={copy.hero[3]} />
    <div className="yc-page-body">
      <div className="yc-pricing-grid">
        {copy.plans.map(({ name, status, price, note, text, features }, index) => {
          const Icon = icons[index];
          return <article key={name}>
            <header>
              <div><h2>{name}</h2><span>{status}</span></div>
              <svg aria-hidden="true" viewBox="0 0 96 86" fill="none" stroke="#17212b" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="49" cy="45" r="32" fill="#17212b"/><circle cx="46" cy="42" r="32" fill="#fffaf0"/>
                <Icon x="24" y="20" width="44" height="44" strokeWidth="1.8" fill={['#ff8971','#7ae2bb','#ffcb51'][index]}/>
                <path d="M75 5q0 12 12 13-12 1-12 14-1-13-13-14 12-1 13-13ZM7 33l-4-1m11-9-7-8m19-1-4-8" fill="#ffd867"/>
              </svg>
            </header>
            <div className="yc-plan">
              <strong>{price}</strong><small>{note}</small>
              <p>{text}</p>
              <ul>{features.map(feature => <li key={feature}><Check/>{feature}</li>)}</ul>
              {index === 0 && <AppLink locale={locale}/>}
            </div>
          </article>;
        })}
      </div>
      <Questions title={copy.title} items={copy.questions}/>
    </div>
  </div>;
}
