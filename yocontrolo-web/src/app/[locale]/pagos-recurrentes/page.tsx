import type { Metadata } from 'next';
import TopicPage from '@/app/components/TopicPage';
import { getLocale } from '@/app/i18n.server';
import { pageMetadata } from '@/app/seo';

const path = '/pagos-recurrentes';
const content = {
  es: {
    metadata: 'Control de gastos fijos y pagos recurrentes',
    description: 'Organiza movimientos recurrentes semanales, mensuales o anuales y revisa tus gastos fijos con YoControlo.',
    name: 'Pagos recurrentes',
    title: '¿Otra vez',
    accent: 'esa cuota?',
    intro: 'Dani acabó la serie en dos días y lleva un año pagando 3,99 € al mes. Programa tus gastos fijos y revisa en el calendario cuándo vence cada uno.',
    steps: [
      ['Identifica tus gastos fijos', 'Revisa los movimientos que se repiten y la cuenta que quieres asociar a cada registro. Comprueba importe y periodicidad antes de programarlos.'],
      ['Programa la recurrencia', 'Configura movimientos semanales, mensuales o anuales. El servidor procesa las recurrencias a su hora. Los movimientos se registran en la app sin dar órdenes a tu banco.'],
      ['Comprueba los cambios', 'Revisa periódicamente los registros y actualiza la información cuando cambie un importe o termine una suscripción. Contrasta siempre los datos de la aplicación con tus movimientos reales.'],
    ],
    questions: [
      ['¿Los pagos se cargan automáticamente en el banco?', 'No. YoControlo programa registros de movimientos, pero no realiza cargos ni transferencias bancarias.'],
      ['¿Qué periodicidades admite?', 'Puedes organizar recurrencias semanales, mensuales o anuales.'],
    ],
  },
  en: {
    metadata: 'Track recurring expenses and payments',
    description: 'Organise weekly, monthly or yearly recurring movements and review your fixed expenses with YoControlo.',
    name: 'Recurring payments',
    title: 'That bill',
    accent: 'again?',
    intro: 'Dani watched the whole show in two days, then paid €3.99 a month for a year. Schedule your recurring expenses and see when each one is due on your calendar.',
    steps: [
      ['Identify fixed expenses', 'Review repeating movements and the account to associate with each record. Check the amount and frequency before scheduling.'],
      ['Schedule the recurring record', 'Configure weekly, monthly or yearly movements. The server processes schedules on time. The app records the transaction without instructing your bank.'],
      ['Check for changes', 'Review records regularly and update them when amounts change or subscriptions end. Always compare the app’s records with real movements.'],
    ],
    questions: [
      ['Are payments automatically charged to my bank?', 'No. YoControlo schedules movement records, but does not make bank charges or transfers.'],
      ['Which frequencies are supported?', 'Organise weekly, monthly or yearly recurring movements.'],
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
  return <TopicPage name="dates" path={path} locale={locale} copy={content[locale]}/>;
}
