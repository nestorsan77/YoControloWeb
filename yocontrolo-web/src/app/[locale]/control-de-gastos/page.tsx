import type { Metadata } from 'next';
import TopicPage from '@/app/components/TopicPage';
import { getLocale } from '@/app/i18n.server';
import { pageMetadata } from '@/app/seo';

const path = '/control-de-gastos';
const content = {
  es: {
    metadata: 'Control de gastos personales',
    description: 'Organiza tus ingresos y gastos por cuenta y categoría. YoControlo reúne movimientos y saldos sin conectar tus bancos.',
    name: 'Control de gastos',
    title: '¿Cuánto suman',
    accent: 'tus cafés?',
    intro: 'Un café de 2,50 € cada día de trabajo suma 50 € en veinte días. Apunta los tuyos y descubre qué gastos se repiten en tus cuentas.',
    steps: [
      ['Registra ingresos y gastos', 'Añade tus movimientos a la cuenta correspondiente y clasifícalos por categoría. El historial permite filtrar por fecha, tipo y categoría.'],
      ['Revisa la evolución', 'Consulta las entradas, salidas y saldos de tus cuentas desde el resumen. Utiliza tus registros para comparar lo que has gastado con lo que esperabas.'],
      ['Haz una revisión semanal', 'Reserva unos minutos para comprobar que tus movimientos están completos. Las categorías te ayudan a localizar gastos que quieres revisar. La calidad del resumen depende de los datos que registres.'],
    ],
    questions: [
      ['¿Necesito conectar mi banco?', 'No. YoControlo no se conecta a tus bancos. Tú registras las cuentas y movimientos que quieres organizar.'],
      ['¿Puedo controlar varias cuentas?', 'Sí. Puedes representar distintas cuentas, como tu banco diario, ahorro o efectivo, y revisar sus movimientos en una misma aplicación.'],
    ],
  },
  en: {
    metadata: 'Personal expense tracking',
    description: 'Organise income and expenses by account and category. YoControlo brings movements and balances together without connecting your banks.',
    name: 'Expense tracking',
    title: 'What’s the cost of',
    accent: 'your coffee?',
    intro: 'A €2.50 coffee on each of twenty workdays adds up to €50. Track your own purchases and see where you spend regularly.',
    steps: [
      ['Record income and expenses', 'Add each movement to its account and category. Filter your history by date, movement type and category.'],
      ['Review trends', 'See income, spending and account balances in the overview. Use your records to compare actual spending with what you expected.'],
      ['Review your records weekly', 'Set aside a few minutes to check that your records are complete. Categories help identify spending to review. The overview depends on the data you enter.'],
    ],
    questions: [
      ['Do I need to connect my bank?', 'No. YoControlo does not connect to your banks. You record the accounts and movements you want to organise.'],
      ['Can I track several accounts?', 'Yes. Represent several accounts, such as everyday banking, savings or cash, and review their movements in one app.'],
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
  return <TopicPage name="coffee" path={path} locale={locale} copy={content[locale]}/>;
}
