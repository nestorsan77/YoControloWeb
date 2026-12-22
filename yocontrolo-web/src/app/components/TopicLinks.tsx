import { ArrowUpRight, CalendarDays, Pizza, Coffee } from 'lucide-react';
import type { Locale } from '../i18n';
import Link from './LocalizedLink';

const topics = [
  { path: '/control-de-gastos', icon: Coffee, es: 'Control de gastos', en: 'Expense tracking' },
  { path: '/gastos-compartidos', icon: Pizza, es: 'Gastos compartidos', en: 'Shared expenses' },
  { path: '/pagos-recurrentes', icon: CalendarDays, es: 'Pagos recurrentes', en: 'Recurring payments' },
];

export default function TopicLinks({ locale, current }: { locale: Locale; current?: string }) {
  return <nav className="yc-topics" aria-label={locale === 'es' ? 'Funciones de la app' : 'App features'}>
    <div>{topics.map(({ path, icon: Icon, ...label }) =>
      <Link key={path} href={path} aria-current={path === current ? 'page' : undefined}>
        <Icon/>{label[locale]}<ArrowUpRight/>
      </Link>
    )}</div>
  </nav>;
}
