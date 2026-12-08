import type { Metadata } from 'next';
import Link from 'next/link';
import OnAnalizWizard from '@/components/forms/OnAnalizWizard';
import FAQSection from '@/components/FAQSection';
import TrackedPhoneLink from '@/components/TrackedPhoneLink';
import { Building2, ShieldCheck, MapPin, CheckCircle, PhoneCall, Scale, ArrowRight } from 'lucide-react';

const SITE_URL = 'https://kdankara.com';
const PAGE_URL = `${SITE_URL}/sincan-kentsel-donusum`;

export const metadata: Metadata = {
  title: 'Sincan Kentsel Dönüşüm Danışmanlığı',
  description:
    "Sincan'daki binanız için bağımsız riskli yapı tespiti, ada/parsel ve emsal analizi, %51 çoğunluk yönetimi, maliyet projeksiyonu ve müteahhit sözleşme kalkanı.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Sincan Kentsel Dönüşüm Danışmanlığı | KD Ankara',
    description:
      "Fatih, Törekent, Plevne ve Sincan merkez mahallelerinde mülk sahiplerini koruyan %100 bağımsız teknik ve hukuki kentsel dönüşüm danışmanlığı.",
    url: PAGE_URL,
    type: 'website',
    locale: 'tr_TR',
  },
};

export default function SincanPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}/#webpage`,
        url: PAGE_URL,
        name: 'Sincan Kentsel Dönüşüm Danışmanlığı | KD Ankara',
        description:
          "Sincan ilçesindeki mülk sahipleri için ada/parsel bazlı imar analizi, inşaat maliyet projeksiyonu ve bağımsız müteahhit sözleşme danışmanlığı.",
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${PAGE_URL}/#service` },
        inLanguage: 'tr-TR',
      },
      {
        '@type': 'Service',
        '@id': `${PAGE_URL}/#service`,
        name: 'Sincan Kentsel Dönüşüm Danışmanlığı',
        serviceType: 'Kentsel Dönüşüm Danışmanlığı',
        url: PAGE_URL,
        provider: {
          '@id': `${SITE_URL}/#business`,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Sincan',
          containedInPlace: {
            '@type': 'City',
            name: 'Ankara',
            sameAs: 'https://www.wikidata.org/wiki/Q3640',
          },
        },
        description:
          "Sincan'da (Fatih, Törekent, Plevne, Atatürk, İstasyon, Yeni Kent) kat maliklerine özel emsal ve maliyet analizi, parsel tevhit fizibilitesi ve hukuki sözleşme danışmanlığı.",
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
            name: 'Sincan Kentsel Dönüşüm',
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
                <MapPin className="w-4 h-4" /> Sincan Kentsel Dönüşüm Danışmanlığı
              </div>
              <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
                Sincan’da Kentsel Dönüşümü Hak Kaybı Yaşamadan Tamamlayın
              </h1>
              <p className="text-slate-300 text-base lg:text-lg mb-6 leading-relaxed">
                Fatih, Törekent, Plevne, Atatürk, İstasyon ve Sincan merkez mahallelerindeki yapılarınız için müteahhitlerden %100 bağımsız emsal analizi, maliyet fizibilitesi ve hukuki sözleşme danışmanlığı sunuyoruz.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>İnşaat Maliyeti ve Emsal Analizi:</strong> Parselin gerçek dönüşüm değerinin tespiti
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>Ada / Parsel Birleştirme (Tevhit):</strong> Değer artıran ortak proje modelleri
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                  <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>Hukuki Sözleşme Kalkanı:</strong> Bina tamamlama sigortası ve kademeli satış güvencesi
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <TrackedPhoneLink className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 transition shadow-lg hover:scale-105">
                  <PhoneCall className="w-5 h-5" /> Sincan Uzmanıyla Görüşün
                </TrackedPhoneLink>
                <a
                  href="#on-analiz-form"
                  className="border border-slate-700 hover:bg-slate-800 text-white font-semibold px-6 py-3.5 rounded-xl transition flex items-center gap-2"
                >
                  Ücretsiz Analiz İsteyin
                </a>
              </div>
            </div>

            <div id="on-analiz-form" className="w-full min-w-0">
              <OnAnalizWizard />
            </div>
          </div>
        </section>

        {/* Sincan'a Özel Riskler ve Stratejiler */}
        <section className="py-16 container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
              Sincan Kentsel Dönüşümünde Dikkat Edilmesi Gereken Kritik Başlıklar
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Sincan’da dönüşüm projelerinin başarıya ulaşması; arsa değeri ile inşaat maliyeti dengesinin doğru kurulmasına, parsel birleştirme fırsatlarının değerlendirilmesine ve güçlü müteahhit teminatlarına bağlıdır.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <Building2 className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Maliyet ve Paylaşım Dengesi</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Tek parselde metrekare kaybı veya yüksek borçlanma riski oluştuğunda, emsal hakları ve güncel inşaat maliyetleri üzerinden en rasyonel kat karşılığı veya yapım modelini hesaplıyoruz.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <ShieldCheck className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Müteahhit Teminat ve Sözleşme Kalkanı</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                İnşaatın gecikmesi veya yarım kalması riskine karşı noterde düzenleme şeklinde sözleşme, Bina Tamamlama Sigortası ve inşaat seviyesine bağlı satış kısıtlaması şartlarını güvenceye alıyoruz.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <Scale className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">%51 Çoğunluk ve Malik Uzlaşması</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Çok hissedarlı binalarda ve komşu parsellerle birleşme (tevhit) süreçlerinde, 6306 sayılı Kanun kapsamındaki salt çoğunluk ve şerefiye adaletini şeffaf raporlarla yönetiyoruz.
              </p>
            </div>
          </div>

          {/* GEO: Sincan'a Özel Alıntılanabilir Özet Veri Tablosu */}
          <div className="max-w-4xl mx-auto mt-14 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-slate-900 px-6 py-4 text-white">
              <h3 className="text-lg font-bold">Sincan Kentsel Dönüşüm 2026 Özeti</h3>
              <p className="text-xs text-slate-300 mt-1">
                Sincan hizmet bölgeleri, teknik öncelikler ve güncel Ankara mevzuat destekleri
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-700">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th className="px-6 py-4 font-semibold text-slate-900 w-1/3">Öncelikli Mahalleler</th>
                    <td className="px-6 py-4">Fatih, Törekent, Plevne, Atatürk, İstasyon, Yeni Kent, Andiçen ve Sincan Merkez.</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th className="px-6 py-4 font-semibold text-slate-900">Kritik Fizibilite Başlığı</th>
                    <td className="px-6 py-4">Parsel bazlı emsal (KAKS) hakkı, <strong>ada/parsel tevhit potansiyeli</strong> ve güncel inşaat maliyeti dengesinin analizi.</td>
                  </tr>
                  <tr>
                    <th className="px-6 py-4 font-semibold text-slate-900">Karar Alma Çoğunluğu</th>
                    <td className="px-6 py-4">6306 sayılı Kanun (7471 sayılı düzenleme) uyarınca arsa payı bazında <strong>%51 salt çoğunluk</strong> yeterlidir.</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th className="px-6 py-4 font-semibold text-slate-900">2026 Kira Yardımı (Ankara)</th>
                    <td className="px-6 py-4">Ev sahiplerine aylık <strong>6.500 TL</strong> (riskli yapılarda 18 ay), kiracılara tek seferlik <strong>13.000 TL</strong> (tahliye sonrası 1 yıl içinde başvuru şartıyla).</td>
                  </tr>
                  <tr>
                    <th className="px-6 py-4 font-semibold text-slate-900">Ücretsiz İlk Değerlendirme</th>
                    <td className="px-6 py-4">Ada/parsel bilgisi ile <strong>24 saat içinde</strong> ücretsiz kentsel dönüşüm ön analiz raporu hazırlanır.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-semibold">
              <Link href="/tools/emsal" className="text-amber-700 hover:text-amber-600 inline-flex items-center gap-1">
                Emsal (KAKS) Hesapla <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/tools/maliyet" className="text-amber-700 hover:text-amber-600 inline-flex items-center gap-1">
                İnşaat Maliyeti Hesapla <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/tools/destek" className="text-slate-700 hover:text-amber-600 inline-flex items-center gap-1">
                2026 Kira Yardımı Sorgula <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Adım Adım Hizmet Süreci */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold mb-4">Sincan Projelerinde 4 Adımlı Güvenli Dönüşüm</h2>
              <p className="text-slate-400">Bağımsız fizibiliteden noter sözleşmesine kontrollü süreç yönetimi.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">01</span>
                <h4 className="font-bold text-lg mb-2">Ücretsiz Ön Analiz</h4>
                <p className="text-xs text-slate-300">Ada/parsel verinizle imar durumu, emsal hakkı ve maliyet tablosu çıkarılır.</p>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">02</span>
                <h4 className="font-bold text-lg mb-2">Teknik Şartname</h4>
                <p className="text-xs text-slate-300">İnşaat kalitesi, kullanılacak malzemeler ve teslim standartları netleştirilir.</p>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">03</span>
                <h4 className="font-bold text-lg mb-2">Teklif Kıyaslama</h4>
                <p className="text-xs text-slate-300">Müteahhit teklifleri paylaşım oranı, mali güç ve teminat açısından değerlendirilir.</p>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <span className="text-amber-400 font-black text-2xl mb-2 block">04</span>
                <h4 className="font-bold text-lg mb-2">Hukuki Güvence</h4>
                <p className="text-xs text-slate-300">Noter sözleşmesi, gecikme cezası ve fesih şartlarıyla mülk sahipleri korunur.</p>
              </div>
            </div>
          </div>
        </section>

        <FAQSection />
      </main>
    </>
  );
}