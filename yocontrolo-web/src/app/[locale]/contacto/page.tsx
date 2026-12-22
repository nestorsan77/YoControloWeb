import { pageMetadata } from '@/app/seo';
import type { Metadata } from 'next';
import { ArrowUpRight, Bug, HelpCircle, Lightbulb, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import PageHero, { Questions } from '@/app/components/PageHero';
import { getLocale } from '@/app/i18n.server';

const content = {
  es: {
    metadata: ['Contacto y ayuda','Contacta con soporte de YoControlo para resolver dudas, reportar errores o compartir propuestas.'],
    hero: ['Ayuda y contacto', '¿Te echamos', 'una pata?', '¿El saldo no cuadra o se te resiste una cuota? Consulta las guías paso a paso o escríbenos directamente.'],
    shortcuts: ['Ver preguntas', 'Escribir al equipo'],
    questions: [
      ['Mi saldo no cuadra. ¿Por dónde empiezo?', 'Comprueba el saldo inicial, las fechas del extracto y si has registrado alguna compra dos veces. Te lo enseñamos con un ejemplo.', '/blog/cuadrar-saldo-importar-extracto-bancario', 'Revisar el saldo paso a paso'],
      ['¿Cómo registro un gasto que se repite?', 'Elige la cuenta, el importe y las fechas del gasto fijo. Puedes ver los próximos vencimientos en el calendario financiero.', '/pagos-recurrentes', 'Ver pagos recurrentes'],
      ['¿Qué hago si ya me han devuelto mi parte?', 'Abre el grupo, busca la devolución y confírmala cuando tengas el dinero. Los pagos se hacen fuera de la app.', '/gastos-compartidos', 'Ver gastos compartidos'],
      ['¿Puedo registrar compras con Apple Wallet?', 'En el iPhone puedes configurar un atajo para cada cuenta. Revisa las tarjetas asignadas para evitar duplicados.', '/blog/cuentas-y-tarjetas-en-un-solo-lugar', 'Configurar el atajo'],
      ['¿Cómo elimino mi cuenta?', 'Puedes solicitar la eliminación desde la app o escribiendo a soporte. Consulta qué datos se conservan y durante cuánto tiempo.', '/privacy#conservacion', 'Ver política de privacidad'],
    ],
    reasons: [[HelpCircle,'Necesito ayuda','Cuéntanos qué estabas intentando hacer y en qué pantalla ocurrió.','Necesito ayuda con YoControlo'],[Bug,'He encontrado un error','Incluye navegador, dispositivo y pasos para reproducirlo. No envíes contraseñas.','He encontrado un error en YoControlo'],[Lightbulb,'Tengo una propuesta','Cuéntanos qué te cuesta hacer hoy y qué te gustaría poder cambiar.','Propuesta para YoControlo']],
    write: 'Escribir a soporte', official: 'Canal oficial', supportText: 'Respondemos desde esta dirección. Para proteger tu cuenta, nunca te pediremos la contraseña, códigos de verificación ni credenciales bancarias.', open: 'Abrir mi correo', safety: 'Antes de enviar una captura', safetyText: 'Oculta saldos, correos, identificadores y cualquier dato que no sea necesario para comprender el problema.',
  },
  en: {
    metadata: ['Contact and help','Contact YoControlo support to ask questions, report issues or share ideas.'],
    hero: ['Help and contact', 'Need a', 'helping paw?', 'Balance looking off or a bill giving you trouble? Try a step-by-step guide or write to us directly.'],
    shortcuts: ['Read FAQs', 'Contact the team'],
    questions: [
      ['My balance looks off. Where do I start?', 'Check the opening balance, statement dates and duplicate purchases. Our guide walks you through an example.', '/blog/cuadrar-saldo-importar-extracto-bancario', 'Check my balance'],
      ['How do I log a recurring expense?', 'Choose an account, amount and dates for your regular expense. Check upcoming bills in the financial calendar.', '/pagos-recurrentes', 'See recurring payments'],
      ['What if someone has already paid me back?', 'Open the group and confirm the repayment when the money arrives. Payments take place outside the app.', '/gastos-compartidos', 'See shared expenses'],
      ['Can I log Apple Wallet purchases?', 'On your iPhone you can set up a shortcut for each account. Check which cards are assigned to avoid duplicates.', '/blog/cuentas-y-tarjetas-en-un-solo-lugar', 'Set up the shortcut'],
      ['How do I delete my account?', 'Request deletion in the app or by email. Our privacy policy explains what is retained and for how long.', '/privacy#conservacion', 'Read our privacy policy'],
    ],
    reasons: [[HelpCircle,'I need help','Tell us what you were trying to do and which screen you were on.','I need help with YoControlo'],[Bug,'I found a problem','Include your browser, device and steps to reproduce it. Never send passwords.','I found a problem in YoControlo'],[Lightbulb,'I have an idea','Tell us what’s hard to do today and what would make it easier.','Idea for YoControlo']],
    write: 'Email support', official: 'Official channel', supportText: 'We reply from this address. To protect your account, we will never ask for your password, verification codes or bank credentials.', open: 'Open my email app', safety: 'Before sending a screenshot', safetyText: 'Hide balances, email addresses, identifiers and any data that is not needed to understand the issue.',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await getLocale(params);
  const copy = content[locale];
  return pageMetadata('/contacto', locale, copy.metadata[0], copy.metadata[1]);
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const copy = content[locale];
  const address = 'soporte@yocontrolo.net';
  return <div className="yc-page">
    <PageHero scene="mail" eyebrow={copy.hero[0]} icon={MessageCircle} title={copy.hero[1]} accent={copy.hero[2]} description={copy.hero[3]}>
      <div className="yc-hero-links">
        <a className="yc-button yc-button-primary" href="#preguntas">{copy.shortcuts[0]}</a>
        <a className="yc-more" href="#escribir"><Mail/>{copy.shortcuts[1]}</a>
      </div>
    </PageHero>
    <div className="yc-page-body">
      <div id="preguntas"><Questions title={locale === 'es' ? 'Preguntas frecuentes' : 'Frequently asked questions'} items={copy.questions}/></div>
      <section id="escribir">
        <div className="yc-section-title"><span className="yc-eyebrow">{copy.official}</span><h2>{copy.shortcuts[1]}</h2></div>
        <div className="yc-process-grid">
          {copy.reasons.map(([Icon,title,text,subject]) =>
            <a key={title} href={`mailto:${address}?subject=${encodeURIComponent(subject)}`}>
              <span><Icon/></span><h3>{title}</h3><p>{text}</p><b>{copy.write}<ArrowUpRight/></b>
            </a>
          )}
        </div>
        <div className="yc-safety"><ShieldCheck/><div><strong>{copy.safety}</strong><p>{copy.safetyText}</p></div></div>
      </section>
      <section className="yc-inline-cta">
        <div><h2>{address}</h2><p>{copy.supportText}</p></div>
        <a className="yc-button yc-button-primary" href={`mailto:${address}`}><Mail/>{copy.open}</a>
      </section>
    </div>
  </div>;
}
