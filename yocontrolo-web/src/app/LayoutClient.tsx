import Image from 'next/image';
import { ArrowRight, ArrowUpRight, CirclePlay, Coffee, Plus } from 'lucide-react';
import Link from './components/LocalizedLink';
import DaniDemo from './components/DaniDemo';
import type { Locale } from './i18n';
import './home.css';

const app = 'https://app.yocontrolo.net/';
const content = {
  es: {
    title: ['¿Dónde se va', 'tu dinero?'],
    intro: 'El café de hoy, la cena que pagaste tú y esa suscripción que juraste cancelar. Con YoControlo ves todos tus gastos y cuentas en un solo lugar.',
    start: 'Empezar gratis', demo: 'Ver cómo funciona',
    balance: 'Saldo total', amount: '1.248,30 €', coffee: 'Café', expense: '−2,50 €',
    benefits: ['Sin conectar tu banco', 'En web y móvil', 'Tú eliges qué registrar', 'Sin tarjeta de crédito'],
    demoTitle: 'Las cuentas de Dani', demoLead: 'Cambia los números y descubre lo que Dani no vio venir.',
    overview: 'Resumen', overviewTitle: '¿Cuánto te queda para el finde?',
    details: 'La nómina en una cuenta, la cena en otra y un poco de efectivo. Registra los movimientos de cada cuenta y consulta el saldo conjunto por moneda.',
    calendar: 'En el calendario financiero puedes consultar qué recibos, deudas y cuotas vencen antes de volver a cobrar.',
    explore: 'Explorar la app', sample: 'Ejemplo', accounts: ['Cuenta diaria', 'Ahorro', 'Efectivo'],
    amounts: ['698,30 €', '500,00 €', '50,00 €'], due: 'Próximo pago', item: 'Gimnasio', date: '12 de mayo', bill: '29,00 €',
    faqTitle: 'Antes de empezar',
    questions: [
      ['¿Tengo que dar acceso a mi banco?', 'No. YoControlo no se conecta a tus bancos ni mueve tu dinero. Tú eliges qué cuentas crear y qué ingresos y gastos registrar.', 'Ver cómo registrar gastos', '/control-de-gastos'],
      ['¿Puedo apuntar un gasto que se repite?', 'Sí. Programa el importe y las fechas de tus recibos o suscripciones. Los movimientos se registran cuando toca, aunque tengas la app cerrada.', 'Descubrir los pagos recurrentes', '/pagos-recurrentes'],
      ['¿Cómo reparto una cuenta con amigos?', 'Crea un grupo, indica quién pagó y elige cuánto le corresponde a cada persona. Si te devuelven su parte por Bizum, puedes confirmar el pago en la app.', 'Ver gastos compartidos', '/gastos-compartidos'],
      ['¿Cuánto cuesta YoControlo?', 'Puedes empezar gratis y seguir usando el plan gratuito sin introducir una tarjeta de crédito.', 'Consultar los planes', '/precios'],
    ],
    end: 'Ahora, tus cuentas.', endText: 'Empieza por el último gasto que recuerdes.',
  },
  en: {
    title: ["Where’s your", 'money going?'],
    intro: 'Today’s coffee, the dinner you paid for and that subscription you swore you’d cancel. YoControlo brings all your spending and accounts together.',
    start: 'Start for free', demo: 'See how it works',
    balance: 'Total balance', amount: '€1,248.30', coffee: 'Coffee', expense: '−€2.50',
    benefits: ['No bank connection', 'Web and mobile', 'You choose what to track', 'No credit card needed'],
    demoTitle: 'Dani’s money maths', demoLead: 'Change the numbers and see what Dani missed.',
    overview: 'Overview', overviewTitle: 'How much is left for the weekend?',
    details: 'Your salary in one account, dinner on another card and some cash in your pocket. Add transactions to each account and see your combined balance by currency.',
    calendar: 'Check the financial calendar for bills, debts and instalments due before your next payday.',
    explore: 'Explore the app', sample: 'Example', accounts: ['Everyday account', 'Savings', 'Cash'],
    amounts: ['€698.30', '€500.00', '€50.00'], due: 'Next payment', item: 'Gym', date: '12 May', bill: '€29.00',
    faqTitle: 'Before you start',
    questions: [
      ['Do I need to give you access to my bank?', 'No. YoControlo doesn’t connect to your banks or move your money. You decide which accounts to create and what income and expenses to record.', 'See how to track expenses', '/control-de-gastos'],
      ['Can I add a recurring expense?', 'Yes. Set the amount and dates of your bills and subscriptions. Transactions are recorded when due, even if the app is closed.', 'Explore recurring payments', '/pagos-recurrentes'],
      ['How do I split a bill with friends?', 'Create a group, enter who paid and choose how much each person owes. When someone sends you a transfer, you can confirm the payment in the app.', 'Explore shared expenses', '/gastos-compartidos'],
      ['How much does YoControlo cost?', 'You can start for free and keep using the free plan without entering a credit card.', 'Compare plans', '/precios'],
    ],
    end: 'Your turn.', endText: 'Start with the last thing you bought.',
  },
} as const;

function Illustration({ locale }: { locale: Locale }) {
  const copy = content[locale];
  return <div className="yc-scene" aria-hidden="true">
    <Image src="/brand/dani.svg" width={640} height={540} alt="" unoptimized preload />
    <div className="yc-expense"><span><Coffee /></span><div>{copy.coffee}<strong>{copy.expense}</strong></div></div>
    <div className="yc-balance">
      <div>{copy.balance}<strong>{copy.amount}</strong></div>
      <svg viewBox="0 0 88 56" fill="none">
        <path d="M4 45 21 29 34 35 50 17 61 24 83 4V53H4Z" fill="#c6f4df"/>
        <path d="M4 45 21 29 34 35 50 17 61 24 83 4m-13 0h13v13" stroke="#108565" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  </div>;
}

function Benefits({ locale }: { locale: Locale }) {
  const icons = [
    <g key="bank"><path d="m3 14 17-11 17 11v3H3z" fill="#ffce57"/><path d="M7 17v15h26V17" fill="#fffcf4"/><path d="M14 18v12m12-12v12m-6-12v12M4 33h32v4H4z"/><circle cx="20" cy="11" r="1.5"/></g>,
    <g key="web"><rect x="2" y="6" width="31" height="23" rx="3" fill="#fffdf3"/><path d="M3 23h26M16 29v5m-6 0h12"/><rect x="23" y="13" width="15" height="24" rx="3" fill="#ff9875"/><path d="M29 33h3"/></g>,
    <g key="record"><rect x="6" y="5" width="27" height="32" rx="4" fill="#fffcf4"/><rect x="13" y="2" width="13" height="7" rx="2" fill="#ab99eb"/><path d="m12 22 5 5 10-12" strokeWidth="3.5"/></g>,
    <g key="card" transform="rotate(-13 20 20)"><rect x="2" y="7" width="36" height="26" rx="4" fill="#ffce57"/><path d="M3 14h34v4H3z" fill="currentColor"/><path d="M8 26h8m4 0h3"/></g>,
  ];
  return <ul className="yc-benefits">{content[locale].benefits.map((label, index) =>
    <li key={label}><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{icons[index]}</svg>{label}</li>
  )}</ul>;
}

export default function Home({ locale }: { locale: Locale }) {
  const c = content[locale];
  return <div className="yc-home">
    <section className="yc-opening">
      <div className="yc-lead">
        <h1>{c.title[0]}{' '}<br/><span>{c.title[1]}
          <svg viewBox="0 0 410 29" preserveAspectRatio="none" aria-hidden="true">
            <path fill="currentColor" d="M5 18C87-4 317-6 403 14c8 2 6 8-2 7C265 8 91 13 10 28 1 30-3 21 5 18Z"/>
          </svg>
        </span></h1>
        <p>{c.intro}</p>
        <div className="yc-actions">
          <a className="yc-start" href={app}>{c.start}<ArrowRight /></a>
          <a href="#demo" className="yc-try"><CirclePlay/>{c.demo}</a>
        </div>
      </div>
      <Illustration locale={locale}/>
    </section>
    <Benefits locale={locale}/>
    <section id="demo" className="yc-examples">
      <h2>{c.demoTitle}</h2><p>{c.demoLead}</p>
      <DaniDemo locale={locale}/>
    </section>
    <section className="yc-overview">
      <div className="yc-account-sheet">
        <header>{c.overview}<span>{c.sample}</span></header>
        <div className="yc-total">{c.balance}<strong>{c.amount}</strong></div>
        {c.accounts.map((account, i) => <div className="yc-account-line" key={account}>{account}<b>{c.amounts[i]}</b></div>)}
        <div className="yc-due"><span>{c.due} · {c.date}<strong>{c.item}</strong></span><b>{c.bill}</b></div>
      </div>
      <div><h2>{c.overviewTitle}</h2><p>{c.details}</p><p>{c.calendar}</p>
        <Link href="/gestion-finanzas-personales">{c.explore}<ArrowRight/></Link>
      </div>
    </section>
    <section className="yc-questions"><h2>{c.faqTitle}</h2>
      {c.questions.map(([title, answer, link, path]) => <details key={title}>
        <summary>{title}<Plus/></summary><p>{answer}</p><Link href={path}>{link}<ArrowUpRight/></Link>
      </details>)}
    </section>
    <section className="yc-close">
      <Image src="/brand/gato-custodio-mark.svg" width={110} height={110} alt="" />
      <h2>{c.end}</h2><p>{c.endText}</p><a className="yc-start" href={app}>{c.start}<ArrowRight/></a>
    </section>
  </div>;
}
