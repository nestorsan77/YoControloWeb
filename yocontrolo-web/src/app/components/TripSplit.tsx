'use client';

import { useState } from 'react';
import { BedDouble, Landmark, Minus, Plus, Users } from 'lucide-react';
import type { Locale } from '../i18n';

const hotel = 420;
const museums = 96;
const currency = { style: 'currency', currency: 'EUR', trailingZeroDisplay: 'stripIfInteger' } as const;
const formatPrice = {
  es: new Intl.NumberFormat('es-ES', currency).format,
  en: new Intl.NumberFormat('en-IE', currency).format,
};

export default function TripSplit({ locale }: { locale: Locale }) {
  const [people, setPeople] = useState(4);
  const [includeMuseums, setIncludeMuseums] = useState(true);
  const es = locale === 'es';
  const money = formatPrice[locale];
  const total = hotel + (includeMuseums ? museums : 0);
  return <div className="yc-trip-ticket">
    <header><span><Users/>{es ? 'Viaje a Londres' : 'Trip to London'}</span><b>LON</b></header>
    <div className="yc-trip-row"><BedDouble/><span>Hotel<small>{es ? 'Lo paga Pablo' : 'Paid by Pablo'}</small></span><b>{money(hotel)}</b></div>
    <label className="yc-trip-row"><Landmark/><span>{es ? 'Museos' : 'Museums'}<small>{es ? 'Los paga Dani' : 'Paid by Dani'}</small></span>
      <b>{money(museums)}</b>
      <input type="checkbox" checked={includeMuseums} onChange={event => setIncludeMuseums(event.target.checked)} aria-label={es ? 'Incluir museos' : 'Include museums'}/>
    </label>
    <div className="yc-trip-people">
      <span>{es ? 'Personas' : 'People'}</span>
      <button type="button" disabled={people === 2} onClick={() => setPeople(people - 1)} aria-label={es ? 'Una persona menos' : 'One fewer person'}><Minus/></button>
      <b>{people}</b>
      <button type="button" disabled={people === 6} onClick={() => setPeople(people + 1)} aria-label={es ? 'Una persona más' : 'One more person'}><Plus/></button>
    </div>
    <output aria-live="polite">
      <span>{es ? 'Por persona' : 'Per person'}<small>{money(total)} ÷ {people}</small></span>
      <strong>{money(total / people)}</strong>
    </output>
  </div>;
}
