import { pageMetadata } from '@/app/seo';
import type { Metadata } from 'next';
import { GuideCover, categories } from '@/app/components/GuideCover';
import Link from '@/app/components/LocalizedLink';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { blogPosts } from '@/app/components/BlogPosts';
import PageHero from '@/app/components/PageHero';
import { getLocale } from '@/app/i18n.server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata('/blog', locale, locale === 'es' ? 'Guías de finanzas personales y control de gastos' : 'Personal finance and expense tracking guides', locale === 'es' ? 'Ideas prácticas para entender tus gastos, organizar varias cuentas y tomar decisiones financieras con calma.' : 'Practical ideas for understanding spending, organising several accounts and making calmer financial decisions.');
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const es = locale === 'es';
  const heading = es
    ? ['Blog de YoControlo', 'Tu dinero,', 'sin rodeos.', 'Del primer café al cierre de mes. Guías con ejemplos y cuentas que puedes hacer mientras lees.']
    : ['YoControlo blog', 'Everyday money,', 'made simple.', 'From your first coffee to the end of the month. Practical guides with examples you can try as you read.'];
  return <div className="yc-page yc-blog">
    <PageHero scene="book" eyebrow={heading[0]} icon={BookOpen} title={heading[1]} accent={heading[2]} description={heading[3]}/>
    <div className="yc-library">
      <fieldset>
        <legend className="sr-only">{es ? 'Filtrar guías por tema' : 'Filter guides by topic'}</legend>
        <label><input className="sr-only" type="radio" name="topic" value="all" defaultChecked/>{es ? 'Todas' : 'All'}</label>
        {Object.entries(categories).map(([key,label]) =>
          <label key={key}><input className="sr-only" type="radio" name="topic" value={key}/>{label[locale]}</label>
        )}
      </fieldset>
      <div className="yc-blog-grid">
        {blogPosts.map(post => {
          const title = es ? post.title : post.titleEn || post.title;
          return <Link key={post.slug} href={`/blog/${post.slug}`} className="yc-blog-card" data-topic={post.category}>
            <GuideCover slug={post.slug}/>
            <div>
              <header><span>{categories[post.category][locale]}</span><span><Clock/>{post.readTime || '5 min'}</span></header>
              <h2>{title}</h2>
              <p>{es ? post.excerpt : post.excerptEn || post.excerpt}</p>
              <strong>{es ? 'Leer guía' : 'Read guide'}<ArrowRight/></strong>
            </div>
          </Link>;
        })}
      </div>
    </div>
  </div>;
}
