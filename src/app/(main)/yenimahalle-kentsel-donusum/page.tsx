import type { Metadata } from 'next';
import Link from 'next/link';
import OnAnalizWizard from '@/components/forms/OnAnalizWizard';
import FAQSection from '@/components/FAQSection';
import TrackedPhoneLink from '@/components/TrackedPhoneLink';
import { Building2, ShieldCheck, MapPin, CheckCircle, PhoneCall, Users, ArrowRight } from 'lucide-react';

const SITE_URL = 'https://kdankara.com';
const PAGE_URL = `${SITE_URL}/yenimahalle-kentsel-donusum`;

export const metadata: Metadata = {
  title: 'Yenimahalle ve Batıkent Kentsel Dönüşüm Danışmanlığı',
  description:
    "Yenimahalle, Batıkent ve Demetevler'de site dönüşümleri, %51 çoğunluk yönetimi, kat karşılığı oran analizi, müteahhit teklif denetimi ve hukuki güvence.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Yenimahalle ve Batıkent Kentsel Dönüşüm Danışmanlığı | KD Ankara',
    description:
      "Batıkent siteleri ve Demetevler bölgesi için müteahhitlerden bağımsız teknik ve hukuki kentsel dönüşüm danışmanlığı.",
    url: PAGE_URL,
    type: 'website',
    locale: 'tr_TR',
  },
};

export default function YenimahallePage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}/#webpage`,
        url: PAGE_URL,
        name: 'Yenimahalle ve Batıkent Kentsel Dönüşüm Danışmanlığı | KD Ankara',
        description:
          "Yenimahalle, Batıkent ve Demetevler'deki kat malikleri ve site yönetimleri için bağımsız imar/emsal analizi, şerefiye paylaşımı ve müteahhit sözleşme danışmanlığı.",
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${PAGE_URL}/#service` },
        inLanguage: 'tr-TR',
      },
      {
        '@type': 'Service',
        '@id': `${PAGE_URL}/#service`,
        name: 'Yenimahalle ve Batıkent Kentsel Dönüşüm Danışmanlığı',
        serviceType: 'Kentsel Dönüşüm Danışmanlığı',
        url: PAGE_URL,
        provider: {
          '@id': `${SITE_URL}/#business`,
        },
        areaServed: [
          {
            '@type': 'AdministrativeArea',
            name: 'Yenimahalle',
            containedInPlace: {
              '@type': 'City',
              name: 'Ankara',
              sameAs: 'https://www.wikidata.org/wiki/Q3640',
            },
          },
          { '@type': 'AdministrativeArea', name: 'Batıkent, Yenimahalle, Ankara' },
          { '@type': 'AdministrativeArea', name: 'Demetevler, Yenimahalle, Ankara' },
        ],
        description:
          "Yenimahalle, Batıkent ve Demetevler bölgesindeki kat maliklerine ve site yönetimlerine özel emsal optimizasyonu, müteahhit fizibilitesi, hukuki sözleşme kalkanı ve ücretsiz ön analiz hizmeti.",
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}/#breadcrumb`,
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
            name: 'Yenimahalle Kentsel Dönüşüm',
            item: PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <main className="min-h-screen bg-slate-50">
        {/* Hero Bölümü */}
        <section className="bg-slate-900 text-white pt-16 pb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-6 border border-amber-500/20">
                <MapPin className="w-4 h-4" /> Yenimahalle & Batıkent Kentsel Dönüşüm Danışmanlığı
              </div>
              <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
                Yenimahalle ve Batıkent’te Bütüncül Dönüşüm Güvencesi
              </h1>
              <p className="text-slate-300 text-base lg:text-lg mb-6 leading-relaxed">
                Batıkent'in çok bloklu kooperatif sitelerinden Demetevler'in yüksek riskli yapı stokuna kadar tüm Yenimahalle genelinde bağımsız teknik ve hukuki süreç yönetimi.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>Site & Kooperatif Yönetimi:</strong> Çok bloklu yapılarda uzlaşma ve emsal optimizasyonu
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>Müteahhit Teknik Filtresi:</strong> Tekliflerin bağımsız finansal ve teknik denetimi
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>%51 Salt Çoğunluk Desteği:</strong> Karar süreçlerinde yasal ve şeffaf koordinasyon
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <TrackedPhoneLink className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 transition shadow-lg hover:scale-105">
                  <PhoneCall className="w-5 h-5" /> Yenimahalle Uzmanıyla Görüşün
                </TrackedPhoneLink>
                <a
                  href="#on-analiz-form"
                  className="border border-slate-700 hover:bg-slate-800 text-white font-semibold px-6 py-3.5 rounded-xl transition flex items-center gap-2"
                >
                  Ücretsiz Analiz İsteyin
                </a>
              </div>
            </div>

            {/* Form Komponenti */}
            <div className="w-full min-w-0" id="on-analiz-form">
              <OnAnalizWizard />
            </div>
          </div>
        </section>

        {/* Yenimahalle & Batıkent Dönüşüm Dinamikleri */}
        <section className="py-16 container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
              Bölgesel Kentsel Dönüşüm Stratejileri
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Yenimahalle ilçesi, Batıkent’teki geniş parsel alanları ile Demetevler’deki dar ve yoğun yapılaşma gibi birbirinden tamamen farklı teknik yaklaşım gerektiren bölgelere sahiptir.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <Users className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Batıkent Site & Kooperatif Dönüşümleri</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Çok malikli toplu konut alanlarında emsal artışı imkanlarını değerlendiriyor, kat malikleri arasında adil şerefiye dağılımı sağlayarak süreçlerin kilitlenmesini önlüyoruz.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <Building2 className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Demetevler Bitişik Nizam Tespiti</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Bina yaş ortalamasının yüksek ve sokakların dar olduğu bölgelerde riskli yapı süreçlerini yönetiyor, ada bazlı veya münferit dönüşüm senaryolarını hazırlıyoruz.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <ShieldCheck className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Müteahhit Teminat & Sözleşme Kalkanı</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Müteahhidin mali gücünü bağımsız olarak doğruluyor; Bina Tamamlama Sigortası, gecikme tazminatları ve fesih şartlarını noter sözleşmesine ekliyoruz.
              </p>
            </div>
          </div>

          {/* GEO: Yenimahalle & Batıkent Alıntılanabilir Özet Veri Tablosu */}
          <div className="max-w-4xl mx-auto mt-14 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-slate-900 px-6 py-4 text-white">
              <h3 className="text-lg font-bold">Yenimahalle & Batıkent Kentsel Dönüşüm 2026 Özeti</h3>
              <p className="text-xs text-slate-300 mt-1">
                Site bazlı dönüşüm, ortalama paylaşım oranları ve Ankara 2026 yasal destek göstergeleri
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-700">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th className="px-6 py-4 font-semibold text-slate-900 w-1/3">Öncelikli Bölgeler</th>
                    <td className="px-6 py-4">Batıkent, Demetevler, Yenimahalle Merkez, Ragıp Tüzün, Gazi Mahallesi, Şentepe ve Çayyolu aksı.</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th className="px-6 py-4 font-semibold text-slate-900">Ortalama Kat Karşılığı Oranı</th>
                    <td className="px-6 py-4">Geniş parsel ve site bazlı dönüşüm alanlarında ortalama <strong>%45 – %52</strong> aralığındadır (emsal ve ada büyüklüğüne göre değişir).</td>
                  </tr>
                  <tr>
                    <th className="px-6 py-4 font-semibold text-slate-900">Kritik Uzmanlık Alanı</th>
                    <td className="px-6 py-4">Batıkent’te <strong>çok bloklu site uzlaşması ve şerefiye adaleti</strong>; Demetevler’de <strong>bitişik nizam riskli yapı ve ada bazlı dönüşüm</strong> planlaması.</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th className="px-6 py-4 font-semibold text-slate-900">Karar Alma Çoğunluğu</th>
                    <td className="px-6 py-4">6306 sayılı Kanun (7471 sayılı düzenleme) uyarınca arsa payı bazında <strong>%51 salt çoğunluk</strong> yeterlidir.</td>
                  </tr>
                  <tr>
                    <th className="px-6 py-4 font-semibold text-slate-900">2026 Kira Yardımı (Ankara)</th>
                    <td className="px-6 py-4">Ev sahiplerine aylık <strong>6.500 TL</strong> (riskli yapılarda 18 ay), kiracılara tek seferlik <strong>13.000 TL</strong> (tahliye sonrası 1 yıl içinde başvuru şartıyla).</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-semibold">
              <Link href="/tools/emsal" className="text-amber-700 hover:text-amber-600 inline-flex items-center gap-1">
                Emsal (KAKS) Hesapla <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/tools/paylasim" className="text-amber-700 hover:text-amber-600 inline-flex items-center gap-1">
                Kat Karşılığı Paylaşım Hesapla <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/blog/ankara-kat-karsiligi-oranlari-serefiye-hesaplama" className="text-slate-700 hover:text-amber-600 inline-flex items-center gap-1">
                Ankara Kat Karşılığı & Şerefiye Rehberi <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Adım Adım Hizmet Süreci */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold mb-4">4 Adımda Yenimahalle Kentsel Dönüşüm Modeli</h2>
              <p className="text-slate-400">Arsa sahiplerinin haklarını %100 koruyan bağımsız süreç haritası.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">01</span>
                <h4 className="font-bold text-lg mb-2">Ücretsiz Ön Analiz</h4>
                <p className="text-xs text-slate-300">Ada/parsel bilginiz ile imar planı ve mevcut emsal haklarınız hesaplanır.</p>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">02</span>
                <h4 className="font-bold text-lg mb-2">Teknik Şartname</h4>
                <p className="text-xs text-slate-300">İnşaat kalitesi, otopark, statik gereksinimler ve malzeme listesi netleştirilir.</p>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">03</span>
                <h4 className="font-bold text-lg mb-2">Fizibilite & İhale</h4>
                <p className="text-xs text-slate-300">Müteahhitlerden toplanan teklifler rasyonel verilerle kıyaslanarak raporlanır.</p>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">04</span>
                <h4 className="font-bold text-lg mb-2">Hukuki Zırh</h4>
                <p className="text-xs text-slate-300">Resmi noter sözleşmesi kat maliklerini hukuki risklere karşı koruyacak şekilde imzalanır.</p>
              </div>
            </div>
          </div>
        </section>

        <FAQSection />
      </main>
    </>
  );
}