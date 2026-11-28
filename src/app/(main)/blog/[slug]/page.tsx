import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft, ShieldCheck } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blogData';

const SITE_URL = 'https://kdankara.com';

const TR_MONTHS: Record<string, string> = {
  ocak: '01',
  şubat: '02',
  mart: '03',
  nisan: '04',
  mayıs: '05',
  haziran: '06',
  temmuz: '07',
  ağustos: '08',
  eylül: '09',
  ekim: '10',
  kasım: '11',
  aralık: '12',
};

function parseTurkishDateToISO(dateStr: string): string {
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length !== 3) return '2026-09-04';
  const day = parts[0].padStart(2, '0');
  const month = TR_MONTHS[parts[1].toLocaleLowerCase('tr-TR')] || '09';
  const year = parts[2];
  return `${year}-${month}-${day}`;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  if (!post) return { title: 'Yazı Bulunamadı' };

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const publishedISO = parseTurkishDateToISO(post.date);

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: postUrl,
    },
    authors: [{ name: 'Göktuğ Usta', url: `${SITE_URL}/hakkimizda` }],
    openGraph: {
      title: post.title,
      description: post.description,
      url: postUrl,
      type: 'article',
      locale: 'tr_TR',
      publishedTime: publishedISO,
      authors: ['Göktuğ Usta'],
      images: [
        {
          url: '/assets/logo.png',
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const publishedISO = parseTurkishDateToISO(post.date);

  // Birleşik Article + BreadcrumbList JSON-LD Şeması (Global Entity Graph'a bağlı)
  const postSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${postUrl}/#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': postUrl,
        },
        headline: post.title,
        description: post.description,
        articleSection: post.category,
        inLanguage: 'tr-TR',
        datePublished: publishedISO,
        dateModified: publishedISO,
        image: `${SITE_URL}/assets/logo.png`,
        author: {
          '@id': `${SITE_URL}/#goktug-usta`,
        },
        publisher: {
          '@id': `${SITE_URL}/#business`,
        },
        about: {
          '@type': 'City',
          name: 'Ankara',
          sameAs: 'https://www.wikidata.org/wiki/Q3640',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${postUrl}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Ana Sayfa',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Bilgi Bankası',
            item: `${SITE_URL}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(postSchema) }}
      />

      {/* Üst Başlık (Hero) Alanı */}
      <div className="bg-slate-50 border-b border-slate-200 py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-amber-600 mb-8 transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4" /> Bilgi Bankasına Dön
          </Link>

          <div className="flex items-center gap-2 mb-6">
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              {post.category}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" /> {post.date}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" /> {post.readTime}
            </span>
            <Link
              href="/hakkimizda"
              className="flex items-center gap-2 hover:text-amber-600 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Göktuğ Usta · KD Ankara
            </Link>
          </div>
        </div>
      </div>

      {/* Makale İçeriği */}
      <article className="container mx-auto px-4 max-w-4xl py-12">
        {post.content}
      </article>

      {/* Kapanış ve CTA */}
      <div className="container mx-auto px-4 max-w-4xl mt-12">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl"></div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4 relative z-10">
            Süreci Tek Başınıza Yönetmek Zorunda Değilsiniz
          </h3>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto relative z-10">
            Binanızın yasal durumu, imar analizi ve müteahhit sözleşmeleri hakkında hata yapmamak için hemen uzman ekibimizle iletişime geçin.
          </p>
          <Link
            href="/on-analiz"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg transition-transform hover:scale-105 relative z-10"
          >
            Ücretsiz Ön Analiz Talep Et
          </Link>
        </div>
      </div>
    </main>
  );
}