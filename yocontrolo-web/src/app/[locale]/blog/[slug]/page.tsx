import '@/app/sections.css';
import { categories } from '@/app/components/GuideCover';
import { localizedPath } from '@/app/localized-path';
import { pageAlternates } from '@/app/seo';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/app/components/LocalizedLink';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, List } from 'lucide-react';
import { blogPosts } from '@/app/components/BlogPosts';
import SpendingGuide from '@/app/components/SpendingGuide';
import { getLocale } from '@/app/i18n.server';
import { PUBLIC_SITE_URL } from '@/app/site';

type Props = { params: Promise<{ slug: string; locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const { slug } = await params;
  const post = blogPosts.find(item => item.slug === slug);
  if (!post) return {};
  const en = locale === 'en';
  const title = en ? post.seoTitleEn || post.titleEn || post.title : post.seoTitle || post.title;
  const description = en ? post.excerptEn || post.excerpt : post.excerpt;
  const url = new URL(localizedPath(`/blog/${post.slug}`, locale), PUBLIC_SITE_URL).href;
  const images = post.image ? [{ url: post.image, alt: en ? post.imageAltEn || post.imageAlt || post.title : post.imageAlt || post.title }] : undefined;
  return {
    title,
    description,
    alternates: pageAlternates(`/blog/${post.slug}`, locale),
    openGraph: {
      title, description, url, type: 'article', siteName: 'YoControlo',
      locale: en ? 'en_GB' : 'es_ES', publishedTime: post.publishedAt,
      authors: [new URL(localizedPath('/sobre-nosotros', locale), PUBLIC_SITE_URL).href], images,
    },
    twitter: { card: post.image ? 'summary_large_image' : 'summary', title, description, images },
  };
}

export default async function BlogArticle({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale(params);
  const post = blogPosts.find(item => item.slug === slug);
  if (!post) notFound();
  const title = locale === 'en' ? post.titleEn || post.title : post.title;
  const excerpt = locale === 'en' ? post.excerptEn || post.excerpt : post.excerpt;
  const content = locale === 'en' ? post.contentEn || post.content : post.content;
  // A horizontally scrollable table must also be reachable without a touchscreen.
  // Only the local, authored HTML is used here. Stable numeric anchors work in both languages.
  const headings: string[] = [];
  const articleContent = content?.replace(/<h2>([^<]+)<\/h2>/g, (_, heading: string) => {
    headings.push(heading);
    return `<h2 id="s${headings.length}">${heading}</h2>`;
  }).replaceAll('<div class="yc-table-scroll">',
    `<div class="yc-table-scroll" tabindex="0" role="region" aria-label="${locale === 'es' ? 'Tabla con desplazamiento horizontal' : 'Horizontally scrollable table'}">`)
    .replaceAll('<pre class=', '<pre tabindex="0" class=');
  const url = new URL(localizedPath(`/blog/${post.slug}`, locale), PUBLIC_SITE_URL).href;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting', '@id': `${url}#article`, mainEntityOfPage: url,
        headline: title, description: excerpt, inLanguage: locale,
        ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
        ...(post.image ? { image: [new URL(post.image, PUBLIC_SITE_URL).href] } : {}),
        author: { '@type': 'Organization', name: post.author || 'YoControlo', url: new URL(localizedPath('/sobre-nosotros', locale), PUBLIC_SITE_URL).href },
        publisher: { '@type': 'Organization', name: 'YoControlo', url: PUBLIC_SITE_URL },
      },
      {
        '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'YoControlo', item: new URL(localizedPath('/', locale), PUBLIC_SITE_URL).href },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: new URL(localizedPath('/blog', locale), PUBLIC_SITE_URL).href },
          { '@type': 'ListItem', position: 3, name: title, item: url },
        ],
      },
    ],
  };
  const relatedPosts = blogPosts.filter(item => item.slug !== slug)
    .sort((a,b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 2);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}/>
    {post.layout === 'spending-guide' ? <SpendingGuide locale={locale}/> : <article className="yc-article">
      <header className="yc-article-header">
        <nav className="yc-article-navigation" aria-label="Blog">
          <Link href="/blog"><ArrowLeft/>{locale === 'es' ? 'Volver al blog' : 'Back to blog'}</Link>
        </nav>
        <span className="yc-eyebrow">{categories[post.category][locale]}</span>
        <h1>{title}</h1>
        <p>{excerpt}</p>
        <div><span>{locale === 'en' ? post.dateEn || post.date : post.date}</span><span><Clock/>{post.readTime || '5 min'}</span></div>
      </header>
      {post.image && <div className="yc-article-image"><Image src={post.image} alt={locale === 'en' ? post.imageAltEn || post.imageAlt || '' : post.imageAlt || ''} fill priority sizes="(max-width: 1000px) 100vw, 1000px"/></div>}
      {headings.length > 1 && <details className="yc-toc">
        <summary><List/>{locale === 'es' ? 'En esta guía' : 'In this guide'}</summary>
        <ol>{headings.map((label, index) => <li key={label}><a href={`#s${index + 1}`}>{label}</a></li>)}</ol>
      </details>}
      <div className="yc-article-content" dangerouslySetInnerHTML={{ __html: articleContent || '' }}/>
    </article>}
    <section className="yc-related-articles" aria-labelledby="related-heading">
      <h2 id="related-heading">{locale === 'es' ? 'Para seguir organizándote' : 'Keep building your overview'}</h2>
      <div>{relatedPosts.map(item => <Link key={item.slug} href={`/blog/${item.slug}`}>
        <h3>{locale === 'es' ? item.title : item.titleEn || item.title}</h3>
        <span className="yc-more">{locale === 'es' ? 'Leer guía' : 'Read guide'}<ArrowRight/></span>
      </Link>)}</div>
    </section>
  </>;
}
