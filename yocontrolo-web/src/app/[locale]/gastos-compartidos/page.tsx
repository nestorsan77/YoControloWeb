import type { Metadata } from 'next';
import TopicPage from '@/app/components/TopicPage';
import { getLocale } from '@/app/i18n.server';
import { pageMetadata } from '@/app/seo';

const path = '/gastos-compartidos';
const content = {
  es: {
    metadata: 'Organizar y repartir gastos compartidos',
    description: 'Registra quién pagó, reparte gastos de forma igual o personalizada y consulta los balances de tu grupo en YoControlo.',
    name: 'Gastos compartidos',
    title: '¿Quién pagó',
    accent: 'la cena?',
    intro: 'Dani adelantó los 60 € de la pizza. Reparte la cuenta, comprueba cuánto debe cada persona y marca las devoluciones cuando lleguen.',
    steps: [
      ['Crea un grupo', 'Invita a usuarios registrados para reunir los gastos de un plan compartido. Cada gasto conserva su relación con el movimiento correspondiente.'],
      ['Registra y reparte el gasto', 'Indica quién pagó y divide el total por igual o con un reparto personalizado. Solicita las confirmaciones correspondientes para que los participantes revisen el gasto.'],
      ['Anota las devoluciones', 'Cuando alguien devuelve dinero por Bizum, transferencia o efectivo, registra el acuerdo y consulta el balance por persona. YoControlo registra la información. El pago se hace fuera de la app.'],
    ],
    questions: [
      ['¿YoControlo envía dinero?', 'No. La aplicación no custodia ni mueve fondos. Las devoluciones se realizan fuera de YoControlo y se registran en la aplicación.'],
      ['¿Todos tienen que pagar la misma parte?', 'No. Puedes usar un reparto igual o personalizado según el acuerdo del grupo.'],
    ],
  },
  en: {
    metadata: 'Organise and split shared expenses',
    description: 'Record who paid, split expenses equally or with custom amounts, and review group balances in YoControlo.',
    name: 'Shared expenses',
    title: 'Who paid for',
    accent: 'dinner?',
    intro: 'Dani paid €60 for pizza. Split the bill, see how much each person owes and tick off repayments as they come in.',
    steps: [
      ['Create a group', 'Invite registered users to bring expenses for a shared plan together. Each expense stays linked to its corresponding movement.'],
      ['Record and split spending', 'Record who paid and divide the total equally or with custom shares. Request the relevant confirmations so participants can review the expense.'],
      ['Record repayments', 'When someone repays using Bizum, a transfer or cash, record the agreement and review balances per person. YoControlo records information. It does not execute payments.'],
    ],
    questions: [
      ['Does YoControlo send money?', 'No. The app does not hold or move funds. Repayments happen outside YoControlo and are recorded in the app.'],
      ['Does everyone have to pay the same share?', 'No. Use an equal or custom split based on the group’s agreement.'],
    ],
  },
} as const;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const copy = content[locale];
  return pageMetadata(path, locale, copy.metadata, copy.description);
}

export default async function Page({ params }: Props) {
  const locale = await getLocale(params);
  return <TopicPage name="dinner" path={path} locale={locale} copy={content[locale]}/>;
}
