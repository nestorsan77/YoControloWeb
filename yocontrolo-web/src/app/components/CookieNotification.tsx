'use client';

import { useState } from 'react';
import { Cookie } from 'lucide-react';
import { useCookieConsent } from '../hooks/useCookieConsent';
import { CookieSettingsModal } from './CookieSettingsModal';
import { commonMessages, type Locale } from '../i18n';

export function CookieNotification({ locale }: { locale: Locale }) {
  const { hasConsent } = useCookieConsent();
  const [open, setOpen] = useState(false);
  if (!hasConsent) return null;
  return <>
    <button className="yc-cookie-settings" onClick={() => setOpen(true)}>
      <Cookie/>{commonMessages[locale].cookieSettings}
    </button>
    {open && <CookieSettingsModal locale={locale} onClose={() => setOpen(false)}/>}
  </>;
}
