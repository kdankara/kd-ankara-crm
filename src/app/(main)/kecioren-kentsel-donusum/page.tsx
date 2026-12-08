import type { Metadata } from 'next';
import Link from 'next/link';
import OnAnalizWizard from '@/components/forms/OnAnalizWizard';
import FAQSection from '@/components/FAQSection';
import TrackedPhoneLink from '@/components/TrackedPhoneLink';
import { ShieldCheck, MapPin, CheckCircle, PhoneCall, Scale, Layers, ArrowRight } from 'lucide-react';

const SITE_URL = 'https://kdankara.com';
const PAGE_URL = `${SITE_URL}/kecioren-kentsel-donusum`;

export const metadata: Metadata = {
  title: 'Keçiören Kentsel Dönüşüm Danışmanlığı',
  description:
    "Keçiören'deki binanız için bağımsız riskli yapı tespiti, kot farkı/emsal analizi, %51 çoğunluk yönetimi, kat karşılığı oran analizi ve müteahhit sözleşme kalkanı.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Keçiören Kentsel Dönüşüm Danışmanlığı | KD Ankara',
    description:
      "Etlik, İncirli, Ayvalı, Sanatoryum ve Subayevleri bölgesinde müteahhitlerden bağımsız, haklarınızı koruyan teknik ve hukuki kentsel dönüşüm danışmanlığı.",
    url: PAGE_URL,
    type: 'website',
    locale: 'tr_TR',
  },
};

export default function KeciorenPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}/#webpage`,
        url: PAGE_URL,
        name: 'Keçiören Kentsel Dönüşüm Danışmanlığı | KD Ankara',
        description:
          "Keçiören ilçesindeki kat malikleri için kot farkı ve emsal doğrulaması, şerefiye analizi ve bağımsız müteahhit sözleşme danışmanlığı.",
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${PAGE_URL}/#service` },
        inLanguage: 'tr-TR',
      },
      {
        '@type': 'Service',
        '@id': `${PAGE_URL}/#service`,
        name: 'Keçiören Kentsel Dönüşüm Danışmanlığı',
        serviceType: 'Kentsel Dönüşüm Danışmanlığı',
        url: PAGE_URL,
        provider: {
          '@id': `${SITE_URL}/#business`,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Keçiören',
          containedInPlace: {
            '@type': 'City',
            name: 'Ankara',
            sameAs: 'https://www.wikidata.org/wiki/Q3640',
          },
        },
        description:
          "Keçiören'de (Etlik, İncirli, Ayvalı, Sanatoryum, Subayevleri, Esertepe) kat maliklerine özel kot farkı analizi, şerefiye paylaşımı, müteahhit fizibilitesi ve hukuki sözleşme danışmanlığı.",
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
            name: 'Keçiören Kentsel Dönüşüm',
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
                <MapPin className="w-4 h-4" /> Keçiören Kentsel Dönüşüm Danışmanlığı
              </div>
              <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
                Keçiören’de Kentsel Dönüşümde Hak Kaybına Uğramayın
              </h1>
              <p className="text-slate-300 text-base lg:text-lg mb-6 leading-relaxed">
                Etlik, İncirli, Ayvalı, Sanatoryum, Subayevleri ve Esertepe başta olmak üzere Keçiören’in yoğun yapı stokunda müteahhitlerden %100 bağımsız, haklarınızı koruyan teknik kalkan.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>Kot & Emsal Doğrulaması:</strong> Eğimli arazide daire ve metrekare kaybını önleme
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>Şerefiye ve Paylaşım Adaleti:</strong> Kat/cephe farklarında adil dağıtım modeli
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>%51 Salt Çoğunluk Yönetimi:</strong> Çok ortaklı binalarda tıkanan süreçleri çözme
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <TrackedPhoneLink className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 transition shadow-lg hover:scale-105">
                  <PhoneCall className="w-5 h-5" /> Keçiören Uzmanıyla Görüşün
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

        {/* Keçiören'e Özel Dönüşüm Zorlukları */}
        <section className="py-16 container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
              Keçiören’de Kentsel Dönüşümün Kritik Püf Noktaları
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Ankara’nın en yüksek nüfus yoğunluğuna sahip ilçelerinden Keçiören’de kentsel dönüşüm; kot avantajları, dar parsel sınırları ve daire paylaşımı açılarından titizlik gerektirir.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <Layers className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Kot Farkı ve Açığa Çıkan Katlar</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Eğimli parsellerde kot farkından doğan katların müteahhit tarafından tek taraflı sahiplenilmesini engelliyor, tüm emsal haklarınızı malikler adına tescilliyoruz.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <ShieldCheck className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Müteahhit Mali Yeterlilik Analizi</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                İnşaatın yarım kalması riskine karşı, teklif veren firmanın geçmiş projelerini, teminat mektubu kapasitesini ve mali bilançosunu bağımsız olarak denetliyoruz.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <Scale className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Malikler Arası Uzlaşma & Hukuk</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Keçiören’deki çok daireli yapılarda yaşanan fikir ayrılıklarını, %51 salt çoğunluk yasası ve şeffaf şerefiye raporlaması ile uzlaşmaya dönüştürüyoruz.
              </p>
            </div>
          </div>

          {/* GEO: Keçiören'e Özel Alıntılanabilir Özet Veri Tablosu */}
          <div className="max-w-4xl mx-auto mt-14 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-slate-900 px-6 py-4 text-white">
              <h3 className="text-lg font-bold">Keçiören Kentsel Dönüşüm 2026 Özeti</h3>
              <p className="text-xs text-slate-300 mt-1">
                Keçiören parsel yapısı, kot avantajları, ortalama paylaşım oranları ve yasal destekler
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-700">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th className="px-6 py-4 font-semibold text-slate-900 w-1/3">Öncelikli Mahalleler</th>
                    <td className="px-6 py-4">Etlik, İncirli, Ayvalı, Sanatoryum, Subayevleri, Esertepe, Kalaba ve Aşağı Eğlence.</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th className="px-6 py-4 font-semibold text-slate-900">Ortalama Kat Karşılığı Oranı</th>
                    <td className="px-6 py-4">Yoğun yapılaşma ve parsel ölçeğine bağlı olarak <strong>%45 – %50</strong> bandındadır (kot farkı ve emsale göre değişir).</td>
                  </tr>
                  <tr>
                    <th className="px-6 py-4 font-semibold text-slate-900">Kritik Teknik Başlık</th>
                    <td className="px-6 py-4">Eğimli parsellerde <strong>kot farkından doğan ilave katların</strong> malikler lehine emsal hesabına dahil edilmesi.</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th className="px-6 py-4 font-semibold text-slate-900">Karar Alma Çoğunluğu</th>
                    <td className="px-6 py-4">6306 sayılı Kanun (7471 sayılı düzenleme) uyarınca arsa payı bazında <strong>%51 salt çoğunluk</strong> yeterlidir.</td>
                  </tr>
                  <tr>
                    <th className="px-6 py-4 font-semibold text-slate-900">2026 Kira Yardımı (Ankara)</th>
                    <td className="px-6 py-4">Ev sahiplerine aylık <strong>6.500 TL</strong> (18 ay), kiracılara tek seferlik <strong>13.000 TL</strong> (tahliye sonrası 1 yıl içinde başvuru şartıyla).</td>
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
              <h2 className="text-3xl font-extrabold mb-4">Keçiören Binaları İçin Güvenli Dönüşüm Rehberi</h2>
              <p className="text-slate-400">Teknik ve hukuki süreçleri sıfır riskle yönetme adımları.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">01</span>
                <h4 className="font-bold text-lg mb-2">Ücretsiz Ön Analiz</h4>
                <p className="text-xs text-slate-300">Binanızın ada/parsel verisi üzerinden imar ve kot potansiyeli çıkarılır.</p>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">02</span>
                <h4 className="font-bold text-lg mb-2">Teknik Şartname</h4>
                <p className="text-xs text-slate-300">İnşaatta kullanılacak malzeme markaları ve kalite standartları bağlayıcı kılınır.</p>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">03</span>
                <h4 className="font-bold text-lg mb-2">Fizibilite Kıyası</h4>
                <p className="text-xs text-slate-300">Müteahhitlerden toplanan teklifler rasyonel verilerle kıyaslanıp raporlanır.</p>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">04</span>
                <h4 className="font-bold text-lg mb-2">Noter Sözleşmesi</h4>
                <p className="text-xs text-slate-300">Gecikme tazminatları ve fesih hakları içeren sözleşme ile süreç başlatılır.</p>
              </div>
            </div>
          </div>
        </section>

        <FAQSection />
      </main>
    </>
  );
}