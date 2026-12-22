'use client';

import { useEffect, useState } from 'react';
import { Gamepad2, Pizza, TvMinimalPlay } from 'lucide-react';
import type { Locale } from '../i18n';

// Amounts in cents. These are the examples in Dani's stories, never account data.
const monthlyFee = 399;
const consolePrice = 60_000;
const dinnerBill = 6_000;
const stories = [
  {
    id: 'suscripcion', icon: TvMinimalPlay, min: 1, max: 48, initial: 12, unit: monthlyFee,
    total: (months: number) => months * monthlyFee,
    es: ['Suscripción', '«Solo son 3,99 € al mes»', 'Dani se suscribió para ver una serie. Se la acabó en dos tardes. ¿Cuánto le cuesta olvidarse de cancelar durante cuatro años?', 'Meses de suscripción', 'Cuota mensual', 'Meses', 'Total pagado', 'Programa el gasto fijo y verás cada cobro en tu calendario.'],
    en: ['Subscription', '“It’s only €3.99 a month”', 'Dani subscribed to watch a show. He finished it in two days. What if he forgets to cancel for four years?', 'Months subscribed', 'Monthly price', 'Months', 'Total paid', 'Schedule a recurring expense to see each charge on your calendar.'],
  },
  {
    id: 'plazos', icon: Gamepad2, min: 0, max: 12, initial: 3, unit: consolePrice,
    total: (paid: number) => consolePrice - paid * 5_000,
    es: ['A plazos', '«La consola me costó 50 €»', 'Eso le costó a Dani en enero. Los otros once meses también quieren jugar. Son doce cuotas de 50 € sin intereses.', 'Cuotas pagadas', 'Precio de la consola', 'Ya pagado', 'Queda por pagar', 'Registra la financiación y marca las cuotas a medida que las pagas.'],
    en: ['Instalments', '“The console cost me €50”', 'That’s what it cost Dani in January. The other eleven months want to play too. Twelve payments of €50, interest-free.', 'Instalments paid', 'Console price', 'Already paid', 'Left to pay', 'Add a payment plan and mark each instalment as paid.'],
  },
  {
    id: 'cena', icon: Pizza, min: 2, max: 6, initial: 2, unit: dinnerBill,
    total: (people: number) => dinnerBill - dinnerBill / people,
    es: ['Cena en grupo', '«Hoy invito yo»', 'Dani paga los 60 € de la cena. A los dos minutos, abre el grupo para pedir un Bizum. Si todos pagan lo mismo, ¿cuánto le tienen que devolver?', 'Personas, incluido Dani', 'Cuenta del restaurante', 'Parte de Dani', 'Le deben a Dani', 'Reparte el gasto en el grupo y confirma cada devolución cuando la recibas.'],
    en: ['Dinner out', '“Dinner’s on me”', 'Dani pays €60 for dinner. Two minutes later, he asks the group for a transfer. If everyone splits it equally, how much is he owed?', 'People, including Dani', 'Restaurant bill', 'Dani’s share', 'Owed to Dani', 'Split the expense with the group and confirm each repayment as it arrives.'],
  },
] as const;

const formatters = {
  es: new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }),
  en: new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }),
};

export default function DaniDemo({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);

  // Reel links open the right calculation even after an in-app language change.
  useEffect(() => {
    function followLink() {
      const index = stories.findIndex(item => '#' + item.id === window.location.hash);
      if (index < 0) return;
      setActive(index);
      document.getElementById(stories[index].id)?.scrollIntoView({ behavior: 'instant' });
    }
    const frame = requestAnimationFrame(followLink);
    window.addEventListener('hashchange', followLink);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', followLink);
    };
  }, []);

  function select(index: number) {
    setActive(index);
    // Keep the address shareable without jumping the page or adding a history entry.
    window.history.replaceState(null, '', '#' + stories[index].id);
  }

  const [inputs, setInputs] = useState<number[]>(() => stories.map(story => story.initial));
  const story = stories[active];
  const count = inputs[active];
  const [, title, intro, label, amount, part, total, tip] = story[locale];
  const money = (cents: number) => formatters[locale].format(cents / 100);
  const result = story.total(count);
  const Icon = story.icon;
  return <div className="yc-demo">
    {stories.map(item => <span key={item.id} id={item.id} className="yc-deep-link" aria-hidden="true"/>)}
    <div className="yc-choices" role="group" aria-label={locale === 'es' ? 'Elige una historia' : 'Choose a story'}>
      {stories.map(({icon: StoryIcon, ...item}, index) =>
        <button key={item.id} type="button" aria-pressed={active === index} onClick={() => select(index)}>
          <StoryIcon/>{item[locale][0]}
        </button>
      )}
    </div>
    <div className="yc-story" data-story={story.id}>
      <div>
        <h3>{title}</h3>
        <p>{intro}</p>
        <label htmlFor="yc-count">{label}<b aria-hidden="true">{count}</b></label>
        <input id="yc-count" type="range" min={story.min} max={story.max} value={count}
          onChange={event => setInputs(inputs.map((n, i) => active === i ? Number(event.target.value) : n))} />
        <div className="yc-limits" aria-hidden="true"><span>{story.min}</span><span>{story.max}</span></div>
      </div>
      <div className="yc-receipt" key={active}>
        <Icon aria-hidden="true"/>
        <div>{amount}<b>{money(story.unit)}</b></div>
        <div>{part}<b>{story.id === 'suscripcion' ? count : money(story.unit - result)}</b></div>
        <output htmlFor="yc-count">{total}<strong>{money(result)}</strong></output>
        <p>{tip}</p>
      </div>
    </div>
  </div>;
}
