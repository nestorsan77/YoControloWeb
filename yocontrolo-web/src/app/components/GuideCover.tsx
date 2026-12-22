import type { BlogPost } from './BlogPosts';
import type { Locale } from '../i18n';
import { CalendarDays, Coffee, CreditCard, NotebookPen, PiggyBank, ReceiptText, Wallet } from 'lucide-react';

export const categories = {
  accounts: { es: 'Cuentas', en: 'Accounts' },
  expenses: { es: 'Gastos', en: 'Spending' },
  saving: { es: 'Ahorro', en: 'Savings' },
} satisfies Record<BlogPost['category'], Record<Locale, string>>;

const covers = {
  'cuadrar-saldo-importar-extracto-bancario': [ReceiptText, '#a3ebce', '#fffdf4'],
  'controlar-suscripciones-gastos-fijos': [CalendarDays, '#ffdc85', '#ff9776'],
  'cuentas-y-tarjetas-en-un-solo-lugar': [CreditCard, '#c6b5fb', '#7fe0b8'],
  'gastos-hormiga-como-controlarlos': [Coffee, '#ffb096', '#fff5e3'],
  'controlar-gastos-sin-banco': [Wallet, '#a3ebce', '#ffc64e'],
  'ahorrar-objetivos-practica': [PiggyBank, '#ffdc85', '#ff9776'],
} as const;

export function GuideCover({ slug }: { slug: string }) {
  const [Icon, tint, color] = covers[slug as keyof typeof covers] || [NotebookPen, '#c6b5fb', '#fffdf4'];
  return <div className="yc-guide-cover" style={{ backgroundColor: tint, color: '#181e2a' }} aria-hidden="true">
    <svg viewBox="0 0 360 176" fill="none" stroke="#181e2a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M56 104q-45-84 64-47T297 68q32 29-20 66" strokeWidth="2.5" strokeDasharray="5 9" opacity=".65"/>
      <ellipse cx="176" cy="151" rx="76" ry="7" stroke="none" fill="#17212b" opacity=".15"/>
      <g transform="rotate(-10 180 92)">
        <Icon x="119" y="23" width="128" height="128" strokeWidth="1.25" fill="#18202c"/>
        <Icon x="115" y="17" width="128" height="128" strokeWidth="1.15" fill={color}/>
        <Icon x="115" y="17" width="128" height="128" strokeWidth="1.15" fill="none"/>
      </g>
      <g transform="translate(88 115) rotate(-23)">
        <circle cx="4" cy="2" r="22" fill="#f3a342"/><circle r="22" fill="#ffcc47"/>
        <path d="M8-10Q-8-17-8 0T8 10M-12-3H4m-16 6H2" strokeWidth="3"/>
      </g>
      <path d="M269 25q0 17 18 20-16 2-18 20-3-18-18-20 16-2 18-20ZM280 113q0 11 12 13-11 0-12 13-2-12-13-13 12-1 13-13Z" strokeWidth="3.5" fill="#fff9dc"/>
      <path d="M94 61 74 53m32-5L89 28m32 10-7-19"/>
    </svg>
  </div>;
}
