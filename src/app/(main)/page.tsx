import type { Metadata } from "next";
import {
    Building2,
    ArrowRight,
    CheckCircle,
    BarChart3,
    Users,
    Shield,
    FileSearch,
    ShieldCheck,
    Scale,
    MapPin,
    Phone,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import dynamic from "next/dynamic";
import HomepageAnalysisForm from "@/components/forms/HomepageAnalysisForm";
import Reveal from "@/components/Reveal";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";

const FAQSection = dynamic(() => import("@/components/FAQSection"));
const CaseStudies = dynamic(() => import("@/components/CaseStudies"));

const SITE_URL = "https://kdankara.com";

export const metadata: Metadata = {
    alternates: {
        canonical: SITE_URL,
    },
};

const homePageSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebPage",
            "@id": `${SITE_URL}/#webpage`,
            url: SITE_URL,
            name: "Ankara Kentsel Dönüşüm Danışmanlığı & Emsal Hesaplama | KD Ankara",
            description:
                "Ankara kentsel dönüşüm danışmanlığı, imar ve emsal analizi, arsa payı değerlendirmesi, müteahhit teklif karşılaştırması ve bağımsız süreç yönetimi.",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#business` },
            inLanguage: "tr-TR",
            // SEO: Sayfanın ana görseli
            primaryImageOfPage: {
                "@type": "ImageObject",
                url: `${SITE_URL}/images/home/ankara-donusum-hero.jpg`,
            },
        },
        {
            "@type": "HowTo",
            "@id": `${SITE_URL}/#howto`,
            name: "Ankara'da 5 Adımda Güvenli Kentsel Dönüşüm Yol Haritası",
            description:
                "Mülk sahiplerinin hak kaybı yaşamadan binalarını yenileyebilmesi için takip edilmesi gereken 5 temel kentsel dönüşüm adımı.",
            inLanguage: "tr-TR",
            step: [
                {
                    "@type": "HowToStep",
                    position: 1,
                    name: "M Mevcut Durum Analizi ve Risk Tespiti",
                    text: "Binanın mevcut imar durumu, arsa payı, yapı yaşı ve riskli yapı koşulları bölgesel verilerle birlikte analiz edilir.",
                },
                {
                    "@type": "HowToStep",
                    position: 2,
                    name: "Stratejik Planlama ve Uygun Modelin Belirlenmesi",
                    text: "Binanın bulunduğu ilçe, emsal potansiyeli ve malik beklentileri doğrultusunda kat karşılığı veya yapım modeli belirlenir.",
                },
                {
                    "@type": "HowToStep",
                    position: 3,
                    name: "Teknik Şartname ve Müteahhit Seçimi",
                    text: "Müteahhit tekliflerinin sağlıklı kıyaslanabilmesi için teknik şartname hazırlanır; mali yeterlilik ve teminat kriterlerine göre seçim yapılır.",
                },
                {
                    "@type": "HowToStep",
                    position: 4,
                    name: "Hukuki Sözleşme ve Süreç Güvencesi",
                    text: "Noterde düzenleme şeklinde arsa payı karşılığı inşaat sözleşmesi hazırlanır; bina tamamlama sigortası, kademeli satış ve fesih maddeleri güvenceye alınır.",
                },
                {
                    "@type": "HowToStep",
                    position: 5,
                    name: "Yapım Denetimi ve Anahtar Teslim Takibi",
                    text: "Ruhsat, inşaat kalitesi, iş programı ve teknik şartname uygunluğu anahtar teslime kadar denetlenir.",
                },
            ],
        },
    ],
};

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(homePageSchema),
                }}
            />

            {/* =====================================================
                HERO
            ====================================================== */}
            <section className="relative bg-primary-950 text-white pt-20 pb-32 lg:pt-32 lg:pb-48 overflow-hidden">
                <div
                    className="absolute inset-0 z-0 opacity-10"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)",
                        backgroundSize: "40px 40px",
                    }}
                />

                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-900/50 to-transparent pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left Column */}
                        <Reveal immediate>
                            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium text-accent-100 mb-8 border border-white/10">
                                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                                Ücretsiz Kentsel Dönüşüm Ön Analizi
                            </div>

                            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6 text-white max-w-2xl">
                                Ankara Kentsel Dönüşüm Danışmanlığı | Haklarınızı Güvenceye Alın
                            </h1>

                            <p className="text-lg text-primary-200 mb-10 max-w-xl leading-relaxed">
                                Binanızın kat karşılığı oranını, arsa payı değerini ve müteahhit sözleşme şartlarını bağımsız uzmanlarımızla ücretsiz analiz edin.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href="#hero-analysis-form" className="hidden sm:block">
                                    <Button
                                        size="lg"
                                        className="bg-accent hover:bg-accent-600 text-white font-bold h-14 px-8 shadow-xl shadow-accent/20 w-full sm:w-auto"
                                    >
                                        Ücretsiz Ön Analiz Başlat
                                    </Button>
                                </Link>

                                <TrackedPhoneLink className="sm:hidden">
                                    <Button
                                        size="lg"
                                        className="bg-accent hover:bg-accent-600 text-white font-bold h-14 px-8 shadow-xl shadow-accent/20 w-full"
                                    >
                                        <Phone className="w-5 h-5 mr-2" />
                                        Bizi Arayın
                                    </Button>
                                </TrackedPhoneLink>

                                <TrackedWhatsAppLink>
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="w-full sm:w-auto border-primary-700 bg-primary-900/50 hover:bg-primary-800 text-white h-14 px-8"
                                    >
                                        WhatsApp'tan Bilgi Al
                                    </Button>
                                </TrackedWhatsAppLink>
                            </div>

                            <div className="mt-8 flex flex-wrap gap-3 text-xs text-primary-100">
                                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2">
                                    <ShieldCheck className="h-4 w-4 text-accent" />
                                    <span>✓ %100 Bağımsız Danışmanlık</span>
                                </div>
                                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2">
                                    <FileSearch className="h-4 w-4 text-accent" />
                                    <span>✓ Ücretsiz Ön Analiz Raporu</span>
                                </div>
                                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2">
                                    <Scale className="h-4 w-4 text-accent" />
                                    <span>✓ Hukuki ve Teknik Sözleşme Desteği</span>
                                </div>
                            </div>

                            <div className="mt-12 flex items-center gap-8 text-sm text-primary-300">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-accent" />
                                    <span>500+ Başarılı Analiz</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-accent" />
                                    <span>Şeffaf Süreç</span>
                                </div>
                            </div>
                        </Reveal>

                        {/* Right Column */}
                        <Reveal className="relative" delay={200} immediate>
                            <div className="absolute -inset-4 bg-accent/20 rounded-2xl blur-3xl -z-10" />
                            <div id="hero-analysis-form" className="scroll-mt-24">
                                <HomepageAnalysisForm />
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* =====================================================
                METHODOLOGY STRIP
            ====================================================== */}
            <div className="bg-white border-b border-gray-100 py-12 relative z-20 -mt-8 mx-auto w-[calc(100%-2rem)] md:w-[calc(100%-4rem)] max-w-6xl rounded-xl shadow-lg">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    {[
                        { icon: FileSearch, title: "İmar & Emsal", href: "/tools/emsal" },
                        { icon: BarChart3, title: "Maliyet Analizi", href: "/tools/maliyet" },
                        { icon: Building2, title: "Gelir Tahmini", href: "/tools/daire" },
                        { icon: Users, title: "Paylaşım Oranı", href: "/tools/paylasim" },
                        { icon: Shield, title: "Yasal Güvence", href: "/surec" },
                    ].map((item, i) => (
                        <Link
                            key={i}
                            href={item.href}
                            className="flex flex-col items-center text-center gap-3 group transition-transform hover:-translate-y-1"
                        >
                            <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary-700 group-hover:bg-accent group-hover:text-white transition-colors">
                                <item.icon className="w-6 h-6" />
                            </div>

                            <span className="font-semibold text-gray-700 text-sm group-hover:text-accent transition-colors">
                                {item.title}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>

            {/* =====================================================
                HOW IT WORKS
            ====================================================== */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <Reveal className="text-center mb-16">
                        <span className="text-accent font-semibold tracking-wide uppercase text-sm">
                            Süreç Nasıl İşliyor?
                        </span>

                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">
                            5 Adımda Güvenli Kentsel Dönüşüm Yol Haritası
                        </h2>

                        <p className="text-gray-600 max-w-2xl mx-auto">
                            KD Ankara olarak,{" "}
                            <Link href="/yenimahalle-kentsel-donusum" className="text-primary-800 font-semibold underline decoration-accent/40 hover:text-accent">
                                Yenimahalle
                            </Link>
                            'den{" "}
                            <Link href="/cankaya-kentsel-donusum" className="text-primary-800 font-semibold underline decoration-accent/40 hover:text-accent">
                                Çankaya
                            </Link>
                            'ya Ankara genelinde kentsel dönüşüm sürecini teknik, hukuki ve stratejik açıdan değerlendirerek daha kontrollü ilerlemenize yardımcı oluyoruz.
                        </p>
                    </Reveal>

                    {/* GÖRSEL 1: YENİLENMİŞ ANKARA VİZYONU (Tam Genişlikte) */}
                    <Reveal className="mb-16 container mx-auto" delay={300}>
                        <img
                            src="/images/home/ankara-donusum-hero.jpg"
                            alt="Ankara kentsel dönüşüm kapsamında yenilenmiş modern konut vizyonu"
                            width={1200}
                            height={675}
                            loading="lazy"
                            className="w-full aspect-video rounded-[2.5rem] object-cover shadow-xl shadow-primary-900/10 border-4 border-white"
                        />
                    </Reveal>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                step: "01",
                                title: "Mevcut Durum Analizi ve Risk Tespiti",
                                desc: "Süreç, binanızın mevcut durumu ve risklerinin değerlendirilmesiyle başlar. İmar durumu, yapı yaşı, teknik koşullar ve bölgesel veriler birlikte ele alınarak ilk tablo netleştirilir.",
                            },
                            {
                                step: "02",
                                title: "Stratejik Planlama ve Uygun Modelin Belirlenmesi",
                                desc: "Binanızın bulunduğu bölge, mevcut yapı özellikleri ve beklentiler doğrultusunda en uygun dönüşüm yaklaşımı belirlenir.",
                            },
                            {
                                step: "03",
                                title: "Teknik Şartname ve Müteahhit Seçimi",
                                desc: "Tekliflerin sağlıklı değerlendirilebilmesi için teknik çerçeve netleştirilir, uygun müteahhit yapısı ve seçim kriterleri belirlenir.",
                            },
                            {
                                step: "04",
                                title: "Hukuki Sözleşme ve Süreç Güvencesi",
                                desc: "Hak kaybı yaşamamak için sözleşme yapısı, yükümlülükler ve kritik maddeler dikkatle değerlendirilir.",
                            },
                            {
                                step: "05",
                                title: "Yapım Denetimi ve Anahtar Teslim Takibi",
                                desc: "Uygulama aşamasında işin planlanan kalite, zaman ve teknik şartlara uygun ilerlemesi takip edilir.",
                            },
                        ].map((item, index) => (
                            <Reveal
                                key={index}
                                delay={index * 100}
                                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative group hover:shadow-md transition-shadow"
                            >
                                <div className="text-6xl font-bold text-gray-100 absolute top-4 right-4 group-hover:text-accent/10 transition-colors">
                                    {item.step}
                                </div>

                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* =====================================================
                WHY KD ANKARA
            ====================================================== */}
            <section className="py-24 bg-white relative z-10 border-b border-gray-100">
                <div className="container mx-auto px-4">
                    <Reveal className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            Neden KD Ankara Danışmanlık?
                        </h2>

                        <p className="text-xl text-gray-600 font-medium">
                            Sürecinizi Şansa Değil, Uzmanına Bırakın
                        </p>
                    </Reveal>

                    <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        <Reveal className="bg-white p-8 rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 group">
                            <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-700 mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                <ShieldCheck className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">
                                Tamamen Şeffaf ve Tarafsız Yönetim
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Biz müteahhit değil, <strong>sizin tarafınızdaki</strong> danışmanlarız. Görüşmelerde mülk sahiplerinin hak ve menfaatlerini gözetir, gizli maliyetler veya son dakika sürprizleri yaşamamanız için her aşamada şeffaf raporlama sunarız.
                            </p>
                        </Reveal>

                        <Reveal className="bg-white p-8 rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 group">
                            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                                <Scale className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">
                                Uçtan Uca Teknik ve Hukuki Kalkan
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Süreciniz sadece inşaattan ibaret değildir. Zemin etüdünden karot alımına, <strong>hak kaybını önlemeye yönelik</strong> sözleşme kontrollerinden ruhsat takibine kadar teknik ve hukuki süreçlerin koordinasyonunu sağlıyoruz.
                            </p>
                        </Reveal>

                        <Reveal className="bg-white p-8 rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 group">
                            <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-700 mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                <MapPin className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">
                                Ankara İmar Mevzuatına Hakimiyet
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                <Link href="/cankaya-kentsel-donusum" className="text-primary-900 font-semibold underline decoration-accent/50 hover:text-accent">Çankaya</Link>,{" "}
                                <Link href="/yenimahalle-kentsel-donusum" className="text-primary-900 font-semibold underline decoration-accent/50 hover:text-accent">Yenimahalle</Link>,{" "}
                                <Link href="/kecioren-kentsel-donusum" className="text-primary-900 font-semibold underline decoration-accent/50 hover:text-accent">Keçiören</Link> ve{" "}
                                <Link href="/sincan-kentsel-donusum" className="text-primary-900 font-semibold underline decoration-accent/50 hover:text-accent">Sincan</Link> gibi ilçelerdeki imar yapısını ve bölgesel farklılıkları dikkate alarak değerlendirme yapıyoruz.
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* =====================================================
                SERVICES PREVIEW
            ====================================================== */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <Reveal className="max-w-3xl">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                Size Hangi Aşamada Destek Oluyoruz?
                            </h2>

                            <p className="text-gray-600 text-lg">
                                Kentsel dönüşüm sürecinin her aşamasında, ihtiyacınıza uygun doğru adımı birlikte netleştiriyoruz.
                            </p>
                        </Reveal>

                        <Link href="/hizmetler">
                            <Button
                                variant="outline"
                                className="gap-2 shrink-0 border-gray-300"
                            >
                                Tüm Hizmetleri İncele
                                <ArrowRight className="w-4 h-4" />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Service 1 */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-accent hover:shadow-xl transition-all group flex flex-col h-full">
                            <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                                <FileSearch className="w-6 h-6" />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Ön Analiz
                            </h3>

                            <p className="text-gray-600 text-sm leading-relaxed grow">
                                Binanızın mevcut imar durumu, arsa payı dağılımı ve yapısal risklerinin veriye dayalı ilk değerlendirmesini sunuyoruz. Ankara'nın güncel imar yapısı ışığında mülkünüzün potansiyelini değerlendirin.
                            </p>

                            <Link href="/on-analiz" className="mt-4 text-xs font-bold text-accent uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                Analiz Al <ArrowRight className="w-3 h-3" />
                            </Link>
                        </div>

                        {/* Service 2 */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-accent hover:shadow-xl transition-all group flex flex-col h-full">
                            <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                                <BarChart3 className="w-6 h-6" />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Teklif Değerlendirme
                            </h3>

                            <p className="text-gray-600 text-sm leading-relaxed grow">
                                Müteahhitlerden gelen teklifleri sadece m² bazında değil; malzeme kalitesi, teminatlar, teknik şartname ve finansal sürdürülebilirlik açısından tarafsız bir gözle analiz ediyoruz.
                            </p>

                            <Link href="/muteahhit" className="mt-4 text-xs font-bold text-accent uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                Detaylı İncele <ArrowRight className="w-3 h-3" />
                            </Link>
                        </div>

                        {/* Service 3 */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-accent hover:shadow-xl transition-all group flex flex-col h-full">
                            <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                                <Users className="w-6 h-6" />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Malik Uzlaşma Yönetimi
                            </h3>

                            <p className="text-gray-600 text-sm leading-relaxed grow">
                                Malikler arasındaki iletişim ve uzlaşma sorunlarını profesyonel bir koordinasyon yaklaşımıyla yönetiyor, karar alma sürecinin daha sağlıklı ilerlemesine yardımcı oluyoruz.
                            </p>

                            <Link href="/hizmetler" className="mt-4 text-xs font-bold text-accent uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                Rehberi Okuyun <ArrowRight className="w-3 h-3" />
                            </Link>
                        </div>

                        {/* Service 4 */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-accent hover:shadow-xl transition-all group flex flex-col h-full">
                            <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                                <Shield className="w-6 h-6" />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Hukuki & Teknik Kalkan
                            </h3>

                            <p className="text-gray-600 text-sm leading-relaxed grow">
                                Kentsel dönüşüm sözleşmelerinden tahliye süreçlerine, devlet desteği başvurularından ruhsat takibine kadar ilgili teknik ve hukuki süreçlerde mülk sahiplerine koordinasyon desteği sağlıyoruz.
                            </p>

                            <Link href="/surec" className="mt-4 text-xs font-bold text-accent uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                Süreç Detayları <ArrowRight className="w-3 h-3" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                ANKARA CONTEXT + CITABLE 2026 DATA TABLE (GEO)
            ====================================================== */}
            <section className="py-24 bg-white border-t border-gray-100">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto space-y-12">
                        <div className="prose prose-lg prose-slate max-w-none">
                            <h2 className="text-3xl font-bold text-primary-900 mb-8 italic">
                                Ankara'da Kentsel Dönüşüm의 Yeni Vizyonu: KD Ankara
                            </h2>

                            <p>
                                Ankara kentsel dönüşüm süreci, 6306 sayılı Kanun kapsamındaki güncel yasal kurallar, ilçe bazlı imar emsalleri ve şerefiye dengesi gözetilerek veriye dayalı şekilde yönetilmelidir.{" "}
                                <Link href="/cankaya-kentsel-donusum" className="text-primary-900 font-semibold underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors">
                                    Çankaya kentsel dönüşüm
                                </Link>{" "}
                                projelerinden{" "}
                                <Link href="/yenimahalle-kentsel-donusum" className="text-primary-900 font-semibold underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors">
                                    Yenimahalle kentsel dönüşüm
                                </Link>{" "}
                                ve{" "}
                                <Link href="/sincan-kentsel-donusum" className="text-primary-900 font-semibold underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors">
                                    Sincan kentsel dönüşüm
                                </Link>{" "}
                                bölgelerine kadar her parselde farklı imar ve paylaşım modelleri ortaya çıkar. KD Ankara, inşaat veya müteahhitlik yapmayan; yalnızca mülk sahiplerinin menfaatini koruyan bağımsız bir danışmanlık merkezidir.
                            </p>

                            {/* GÖRSEL 2: TEKNİK VE HUKUKİ ANALİZ */}
                            <Reveal className="my-12 grid md:grid-cols-5 gap-8 items-center bg-gray-50 p-8 rounded-3xl border border-gray-100" delay={150}>
                                <div className="md:col-span-2">
                                    <img
                                        src="/images/home/teknik-hukuki-analiz.jpg"
                                        alt="KD Ankara uzmanları teknik proje ve hukuki sözleşme inceliyor"
                                        width={600}
                                        height={450}
                                        loading="lazy"
                                        className="w-full aspect-[4/3] rounded-2xl object-cover shadow-lg"
                                    />
                                </div>
                                <div className="md:col-span-3 prose prose-slate prose-lg mb-0">
                                    <h4 className="text-2xl font-bold text-primary-900 mt-0">
                                        72 Saatte Profesyonel Fizibilite ve Şerefiye Analizi
                                    </h4>

                                    <p className="text-gray-700 leading-relaxed mb-0">
                                        Ücretsiz ön analiz sonrasında talep edilmesi halinde;{" "}
                                        <Link href="/tools/emsal" className="text-primary-900 font-bold underline hover:text-accent">
                                            imar ve emsal analizi
                                        </Link>
                                        ,{" "}
                                        <Link href="/tools/maliyet" className="text-primary-900 font-bold underline hover:text-accent">
                                            maliyet projeksiyonu
                                        </Link>
                                        , paylaşım simülasyonu, <strong>bağımsız şerefiye değerlemesi</strong> ve müteahhit değerlendirme kriterlerini içeren kapsamlı bir <strong>"Stratejik Dönüşüm Raporu"</strong> 72 saat içinde hazırlanır.
                                    </p>
                                </div>
                            </Reveal>


                            {/* GEO: Yapay zeka motorlarının doğrudan alıntılayabileceği 2026 Ankara özet veri tablosu */}
                            <div className="not-prose my-10 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50/70">
                                <div className="bg-primary-900 px-6 py-4 text-white">
                                    <h3 className="text-lg font-bold">
                                        Ankara Kentsel Dönüşüm 2026 Temel Verileri (Özet)
                                    </h3>
                                    <p className="text-xs text-primary-200 mt-1">
                                        6306 sayılı Kanun, 7471 sayılı düzenleme ve Ankara güncel piyasa göstergeleri
                                    </p>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm text-gray-700">
                                        <tbody className="divide-y divide-gray-200">
                                            <tr className="bg-white">
                                                <th className="px-6 py-4 font-semibold text-gray-900 w-1/3">Karar Çoğunluğu</th>
                                                <td className="px-6 py-4">Arsa payı bazında <strong>%51 salt çoğunluk</strong> (7471 sayılı Kanun ile 2/3 şartı kaldırıldı).</td>
                                            </tr>
                                            <tr>
                                                <th className="px-6 py-4 font-semibold text-gray-900">Riskli Yapı Başvurusu</th>
                                                <td className="px-6 py-4">Tek bir kat malikinin başvurusu yeterlidir; tebligat sonrası <strong>15 gün</strong> itiraz hakkı ve kesinleşme sonrası <strong>60+30 gün</strong> tahliye süresi bulunur.</td>
                                            </tr>
                                            <tr className="bg-white">
                                                <th className="px-6 py-4 font-semibold text-gray-900">Ankara Kira Yardımı (2026)</th>
                                                <td className="px-6 py-4">Ev sahiplerine aylık <strong>6.500 TL</strong> (riskli yapılarda 18 ay, riskli/rezerv alanlarda 48 aya kadar), kiracılara tek seferlik <strong>13.000 TL</strong>, sınırlı ayni hak sahiplerine <strong>32.500 TL</strong>.</td>
                                            </tr>
                                            <tr>
                                                <th className="px-6 py-4 font-semibold text-gray-900">Destek Başvuru Süresi</th>
                                                <td className="px-6 py-4">Tahliye veya yıkım tarihinden itibaren en geç <strong>1 yıl</strong> içinde başvurulmalıdır.</td>
                                            </tr>
                                            <tr className="bg-white">
                                                <th className="px-6 py-4 font-semibold text-gray-900">Ortalama Kat Karşılığı Oranları</th>
                                                <td className="px-6 py-4">Çankaya <strong>%50 – %55</strong>, Yenimahalle & Batıkent <strong>%45 – %52</strong>, Keçiören <strong>%45 – %50</strong> bandındadır (parsele ve emsale göre değişir).</td>
                                            </tr>
                                            <tr>
                                                <th className="px-6 py-4 font-semibold text-gray-900">Sözleşme Geçerlilik Şartı</th>
                                                <td className="px-6 py-4">Kat karşılığı inşaat sözleşmeleri mutlaka <strong>noterde düzenleme şeklinde</strong> yapılmalı, ruhsat öncesi <strong>Bina Tamamlama Sigortası</strong> veya yasal teminat sağlanmalıdır.</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold text-primary-800 mt-10 mb-4">
                                Mahalle Bazlı Uzmanlık: Çankaya'dan Keçiören'e
                            </h3>

                            <p>
                                Binanızın değeri yalnızca mevcut yapı özellikleriyle değil, bulunduğu bölgenin imar yapısı ve dönüşüm potansiyeliyle de ilişkilidir. Ayrancı, Bahçelievler ve Gaziosmanpaşa gibi merkezi bölgelerde parsel bazlı yüksek değerleme öne çıkarken, Batıkent veya{" "}
                                <Link href="/kecioren-kentsel-donusum" className="text-primary-900 font-semibold underline decoration-accent/50 underline-offset-4 hover:text-accent transition-colors">
                                    Keçiören kentsel dönüşüm
                                </Link>{" "}
                                alanlarında ada bazlı değerlendirmeler gündeme gelir. Bu nedenle her mülkü kendi konumu ve mevcut imar verileri üzerinden analiz etmek gerekir.
                            </p>

                            <h3 className="text-2xl font-bold text-primary-800 mt-10 mb-4">
                                Deprem Güvenliği ve Estetik Bir Arada
                            </h3>

                            <p>
                                Dönüşüm yalnızca yapının yenilenmesi değil, aynı zamanda yaşam kalitesi ve mülkün gelecekteki kullanım değerinin geliştirilmesi açısından da ele alınır. Modern yapı standartları, enerji verimliliği ve çağdaş mimari yaklaşım birlikte değerlendirildiğinde daha nitelikli yaşam alanları oluşturulur.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                TRUST CHECKLIST
            ====================================================== */}
            <section className="py-24 bg-primary-900 text-white">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* GÖRSEL 3: YEŞİL DOKU VE GÜVENLİ YAŞAM */}
                        <Reveal className="relative" delay={100}>
                            <img
                                src="/images/home/ankara-yasam-dokusu.jpg"
                                alt="Ankara kentsel dönüşüm sonrası yeşil alanlar ve güvenli konutlar"
                                width={800}
                                height={600}
                                loading="lazy"
                                className="w-full aspect-[4/3] rounded-[2rem] object-cover shadow-2xl shadow-primary-950/30 border-4 border-primary-800"
                            />
                            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/10 rounded-full blur-2xl -z-10" />
                        </Reveal>

                        <div>
                            <h2 className="text-3xl font-bold mb-6">
                                Kararı Şansa Bırakmıyoruz,
                                <br />
                                <span className="text-accent">
                                    Bunları Kontrol Ediyoruz
                                </span>
                            </h2>

                            <p className="text-primary-200 mb-8 leading-relaxed">
                                Kentsel dönüşüm sürecinde yalnızca teklif değil; haklarınızı, potansiyelinizi ve olası riskleri birlikte değerlendiriyoruz.
                            </p>

                            <Link href="/on-analiz">
                                <Button className="bg-white text-primary-900 hover:bg-gray-100 font-bold">
                                    Hemen Analiz Başlat
                                </Button>
                            </Link>

                            <div className="grid sm:grid-cols-2 gap-4 mt-12">
                                {[
                                    {
                                        title: "Arsa Payı ve Mevcut Durum",
                                        desc: "Binanın mevcut yapısı, arsa payı dağılımı ve mevcut durumun karar sürecine etkisi değerlendirilir.",
                                    },
                                    {
                                        title: "Bölgesel Potansiyel",
                                        desc: "Bulunduğunuz bölgenin imar yapısı, emsal durumu ve dönüşüm potansiyeli birlikte ele alınır.",
                                    },
                                    {
                                        title: "Teklif Yapısı Analizi",
                                        desc: "Müteahhit tekliflerinde görünen ve görünmeyen farklar, gerçek avantaj ve riskler açısından değerlendirilir.",
                                    },
                                    {
                                        title: "Süreç Riskleri",
                                        desc: "Zaman, uygulama, sözleşme ve iletişim kaynaklı risk başlıkları önceden görünür hale getirilir.",
                                    },
                                    {
                                        title: "Hak Kaybı İhtimali",
                                        desc: "Yanlış karar, eksik sözleşme veya yetersiz değerlendirme nedeniyle oluşabilecek hak kaybı ihtimalleri kontrol edilir.",
                                    },
                                ].map((item, i) => (
                                    <div
                                        key={i}
                                        className={`flex items-start gap-4 bg-primary-800/50 p-5 rounded-lg border border-primary-700 hover:bg-primary-800 transition-all group ${
                                            i === 4 ? "sm:col-span-2" : ""
                                        }`}
                                    >
                                        <CheckCircle className="w-6 h-6 text-accent shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />

                                        <div>
                                            <h3 className="text-base font-semibold text-white mb-1.5">
                                                {item.title}
                                            </h3>

                                            <p className="text-sm text-primary-200 leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                CASE STUDIES
            ====================================================== */}
            <CaseStudies />

            {/* =====================================================
                FAQ
            ====================================================== */}
            <FAQSection />

            {/* =====================================================
                FINAL CTA
            ====================================================== */}
            <section className="py-20 bg-accent text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-6">
                        Aklınızda Soru İşareti Kalmasın
                    </h2>

                    <p className="text-accent-100 mb-8 max-w-2xl mx-auto text-lg">
                        Binanızın mevcut durumu, dönüşüm potansiyeli veya teklif süreciyle ilgili ön değerlendirme almak için bizimle iletişime geçin.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link href="/on-analiz">
                            <Button
                                size="lg"
                                className="bg-white text-accent hover:bg-gray-100 font-bold h-14 px-8 w-full sm:w-auto"
                            >
                                Ücretsiz Ön Analiz Al
                            </Button>
                        </Link>

                        <TrackedWhatsAppLink>
                            <Button
                                size="lg"
                                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-accent transition-colors h-14 px-8 w-full sm:w-auto font-bold"
                            >
                                WhatsApp’tan Bilgi Al
                            </Button>
                        </TrackedWhatsAppLink>
                    </div>
                </div>
            </section>
        </div>
    );
}