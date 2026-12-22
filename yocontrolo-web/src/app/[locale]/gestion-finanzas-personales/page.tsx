import { pageMetadata } from '@/app/seo';
import type { Metadata } from 'next';
import Link from '@/app/components/LocalizedLink';
import { ArrowDown, ArrowRight, Check, Plane } from 'lucide-react';
import TripSplit from '@/app/components/TripSplit';
import TopicLinks from '@/app/components/TopicLinks';
import PageHero, { AppLink, Questions } from '@/app/components/PageHero';
import { getLocale } from '@/app/i18n.server';

const content = {
  es: {
    metadata: ['Gestión de finanzas personales sin conectar bancos', 'Descubre cómo YoControlo organiza cuentas, movimientos, pagos recurrentes, deudas y gastos compartidos.'],
    hero: ['Finanzas personales', '¿Te llega para', 'la escapada?', 'Suma lo que tienes en tus cuentas, mira qué pagos caen antes del viaje y reparte los gastos con el grupo. Todo sin dar acceso a tu banco.'],
    start: ['Cómo empezar', 'Del primer café al cierre de mes'],
    steps: [
      ['01', 'Añade tus cuentas', 'Empieza por la cuenta que más usas. Puedes añadir también efectivo, ahorro e inversiones.'],
      ['02', 'Apunta el café', 'Registra el importe, la categoría y de dónde salió el dinero. Si pagas con Apple Wallet, puedes configurar un atajo para registrar el gasto.'],
      ['03', 'Revisa el mes', 'Compara ingresos y gastos y mira qué parte de tu saldo vas a necesitar para los próximos recibos.'],
    ],
    modulesHeading: 'Las preguntas de todos los meses',
    modules: [
      ['¿En qué me lo he gastado?', 'Filtra tus movimientos por fecha y categoría. Si compartiste el gasto, puedes volver al reparto desde el movimiento.'],
      ['¿Qué me queda por pagar?', 'Consulta en el calendario los gastos fijos, las deudas y las cuotas de tus financiaciones.'],
      ['¿Cómo voy respecto al mes pasado?', 'En el resumen puedes comparar lo que llevas de mes con el mismo periodo del mes anterior.'],
      ['¿Quién puso el dinero?', 'Anota quién adelantó la cena y reparte la cuenta a partes iguales o según lo que pidió cada uno.'],
      ['¿Ya me han devuelto mi parte?', 'Abre el aviso para ir al pago y confírmalo cuando recibas el dinero.'],
      ['¿Quién tiene acceso?', 'Tú eliges a quién invitas al grupo. Tu sesión y tus cuentas personales siguen siendo tuyas.'],
    ],
    group: ['Gastos compartidos', 'Pablo reserva el hotel. Dani paga los museos.', 'Cambia el número de viajeros o quita los museos para ver cuánto le toca a cada uno. En la app puedes ajustar el reparto y anotar las devoluciones. El dinero os lo enviáis por fuera.', 'Invita al grupo a quienes viajan contigo', 'Ajusta el reparto si alguien se salta un plan', 'Confirma cada devolución al recibirla'],
    cta: ['Tu primera cuenta','Pruébalo con tus propios números.','No necesitas conectar ninguna entidad bancaria.','Abrir la app'],
  },
  en: {
    metadata: ['Personal finance management without bank connections', 'Learn how YoControlo organises accounts, movements, recurring payments, debts and shared expenses.'],
    hero: ['Personal finance', 'Can you afford', 'a trip away?', 'Add up your balances, check what’s due before the trip and split costs with your friends. No bank login needed.'],
    start: ['Getting started', 'From your first coffee to the end of the month'],
    steps: [
      ['01', 'Add your accounts', 'Start with your everyday account. You can also add cash, savings and investments.'],
      ['02', 'Log the coffee', 'Record the amount, category and account. If you pay with Apple Wallet, you can set up a shortcut to log the expense.'],
      ['03', 'Check your month', 'Compare income and spending and see how much you’ll need for upcoming bills.'],
    ],
    modulesHeading: 'Questions that come up every month',
    modules: [
      ['Where did it go?', 'Filter transactions by date and category. For shared expenses, open the split from the transaction.'],
      ['What’s left to pay?', 'Check your calendar for recurring expenses, debts and instalments.'],
      ['How does this month compare?', 'Compare the month so far with the same period last month in your overview.'],
      ['Who paid?', 'Log who covered dinner and split the bill equally or according to each person’s order.'],
      ['Have I been paid back?', 'Open the notification to see the payment and confirm it once the money arrives.'],
      ['Who has access?', 'You decide who to invite to the group. Your login and personal accounts stay yours.'],
    ],
    group: ['Shared expenses', 'Pablo books the hotel. Dani pays for the museums.', 'Change the number of travellers or skip the museums to see the cost per person. In the app you can adjust the split and record repayments. You settle up outside the app.', 'Invite your travel companions', 'Adjust the split if someone skips an activity', 'Confirm each repayment as it arrives'],
    cta: ['Your first account','Try it with your own numbers.','You do not need to connect a bank.','Open the app'],
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await getLocale(params);
  const copy = content[locale];
  return pageMetadata('/gestion-finanzas-personales', locale, copy.metadata[0], copy.metadata[1]);
}

export default async function ProductPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const copy = content[locale];
  const es = locale === 'es';
  return <div className="yc-page">
    <PageHero scene="trip" eyebrow={copy.hero[0]} icon={Plane} title={copy.hero[1]} accent={copy.hero[2]} description={copy.hero[3]}>
      <div className="yc-hero-links">
        <AppLink locale={locale}/>
        <a className="yc-more" href="#grupos">{es ? 'Repartir el viaje' : 'Split the trip'}<ArrowDown/></a>
      </div>
    </PageHero>
    <TopicLinks locale={locale}/>
    <div className="yc-page-body">
      <section>
        <div className="yc-section-title"><span className="yc-eyebrow">{copy.start[0]}</span><h2>{copy.start[1]}</h2></div>
        <div className="yc-process-grid">{copy.steps.map(([number,title,text]) =>
          <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
        )}</div>
      </section>
      <section id="grupos" className="yc-product-deep-dive">
        <div>
          <span className="yc-eyebrow">{copy.group[0]}</span>
          <h2>{copy.group[1]}</h2>
          <p>{copy.group[2]}</p>
          <ul>{copy.group.slice(3).map(item => <li key={item}><Check/>{item}</li>)}</ul>
          <Link className="yc-more" href="/gastos-compartidos">{es ? 'Cómo funcionan los grupos' : 'How groups work'}<ArrowRight/></Link>
        </div>
        <TripSplit locale={locale}/>
      </section>
      <Questions title={copy.modulesHeading} items={copy.modules}/>
      <section className="yc-inline-cta">
        <div><span className="yc-eyebrow">{copy.cta[0]}</span><h2>{copy.cta[1]}</h2><p>{copy.cta[2]}</p></div>
        <a className="yc-button yc-button-primary" href="https://app.yocontrolo.net/">{copy.cta[3]} <ArrowRight/></a>
      </section>
    </div>
  </div>;
}
