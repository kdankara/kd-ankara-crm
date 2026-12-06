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
    ChevronRight,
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
                    name: "Mevcut Durum Analizi ve Risk Tespiti",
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
        <div className="flex flex-col min-h-screen bg-[#f4f6f9]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(homePageSchema),
                }}
            />

            {/* =====================================================
                HERO + MIMARI VİTRİN + ALT İKON ŞERİDİ
            ====================================================== */}
            <section className="relative bg-[#0a1d3b] text-white overflow-hidden border-b border-slate-300/20">
                {/* Sağ Tarafta Arka Planla Bütünleşen Mimari Bina Görseli */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/home/ankara-donusum-hero.jpg"
                        alt="Ankara kentsel dönüşüm kapsamında yenilenmiş modern konut vizyonu"
                        width={1600}
                        height={900}
                        className="w-full h-full object-cover object-right lg:object-center opacity-35 lg:opacity-85"
                    />
                    {/* Sol Lacivertten Sağa Doğru Mimari Degrade Geçişi */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#081730] via-[#0d2449]/95 lg:via-[#0f2952]/85 to-[#0a1d3b]/30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071326] via-transparent to-[#0a1d3b]/50" />
                </div>

                <div className="container mx-auto px-4 relative z-10 pt-14 pb-16 lg:pt-24 lg:pb-24">
                    <div className="max-w-2xl">
                        <Reveal immediate>
                            <p className="text-accent-400 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-3">
                                Veriye Dayalı Bağımsız Dönüşüm Merkezi
                            </p>

                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.18] tracking-tight text-white mb-5 drop-shadow-sm">
                                Ankara Kentsel Dönüşüm Danışmanlığı
                                <span className="sr-only"> | </span>
                                <span className="block text-slate-100 mt-1.5 font-semibold">
                                    Haklarınızı Güvenceye Alın.
                                </span>
                            </h1>

                            <p className="text-base sm:text-lg text-slate-200/95 mb-8 max-w-xl leading-relaxed">
                                Binanızın kat karşılığı oranını, arsa payı değerini ve müteahhit sözleşme şartlarını bağımsız uzmanlarımızla ücretsiz analiz edin.
                            </p>

                            {/* Kurumsal Çift Buton Grubu */}
                            <div className="flex flex-col sm:flex-row gap-3.5">
                                <Link href="#hero-analysis-form" className="hidden sm:block">
                                    <Button
                                        size="lg"
                                        className="bg-gradient-to-b from-[#f97316] to-[#d9530f] hover:from-[#fb923c] hover:to-[#ea580c] text-white font-bold h-13 px-8 rounded-md border border-orange-300/30 shadow-[0_10px_25px_rgba(217,83,15,0.35)]"
                                    >
                                        Ücretsiz Ön Analiz Başlat
                                    </Button>
                                </Link>

                                <TrackedPhoneLink className="sm:hidden">
                                    <Button
                                        size="lg"
                                        className="bg-gradient-to-b from-[#f97316] to-[#d9530f] text-white font-bold h-13 px-8 rounded-md border border-orange-300/30 w-full"
                                    >
                                        <Phone className="w-5 h-5 mr-2" />
                                        Bizi Arayın
                                    </Button>
                                </TrackedPhoneLink>

                                <Link href="/hizmetler">
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="w-full sm:w-auto border-slate-300/45 bg-[#0b1d3a]/65 hover:bg-white/15 hover:border-white text-white font-medium h-13 px-8 rounded-md backdrop-blur-sm"
                                    >
                                        Hizmetleri Gör
                                    </Button>
                                </Link>
                            </div>

                            {/* Güven Göstergeleri */}
                            <div className="mt-9 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-200">
                                <span className="inline-flex items-center gap-2">
                                    <ShieldCheck className="h-4 w-4 text-accent-400 shrink-0" />
                                    %100 Bağımsız Danışmanlık
                                </span>
                                <span className="inline-flex items-center gap-2">
                                    <FileSearch className="h-4 w-4 text-accent-400 shrink-0" />
                                    500+ Başarılı Analiz
                                </span>
                                <span className="inline-flex items-center gap-2">
                                    <Scale className="h-4 w-4 text-accent-400 shrink-0" />
                                    Hukuki & Teknik Sözleşme Desteği
                                </span>
                            </div>
                        </Reveal>
                    </div>
                </div>

                {/* Alt Koyu Cam İkon Şeridi (Hedef Görseldeki Çizgili Yatay Bar) */}
                <div className="relative z-10 bg-[#071428]/90 backdrop-blur-md border-t border-white/15">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-2 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-white/15">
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
                                    className="flex items-center justify-center gap-3 py-4 px-3 group hover:bg-white/5 transition-colors"
                                >
                                    <item.icon className="w-5 h-5 text-slate-200 group-hover:text-accent-400 transition-colors shrink-0" />
                                    <span className="font-semibold text-slate-100 text-xs sm:text-sm group-hover:text-white tracking-wide">
                                        {item.title}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                NASIL ÇALIŞIR? (OK ADIMLI ŞERİT + 5 ADIM DETAYI)
            ====================================================== */}
            <section className="py-16 lg:py-20 bg-gradient-to-b from-[#f8fafc] to-[#e9eef5] border-b border-slate-200">
                <div className="container mx-auto px-4">
                    <Reveal className="text-center mb-10">
                        <div className="flex items-center justify-center gap-4 mb-3">
                            <span className="h-px w-12 sm:w-24 bg-slate-300" />
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d2242]">
                                Süreç Nasıl İşliyor?
                            </h2>
                            <span className="h-px w-12 sm:w-24 bg-slate-300" />
                        </div>

                        <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
                            KD Ankara olarak,{" "}
                            <Link href="/yenimahalle-kentsel-donusum" className="text-[#0d2242] font-semibold underline decoration-accent/50 hover:text-accent">
                                Yenimahalle
                            </Link>
                            &apos;den{" "}
                            <Link href="/cankaya-kentsel-donusum" className="text-[#0d2242] font-semibold underline decoration-accent/50 hover:text-accent">
                                Çankaya
                            </Link>
                            &apos;ya Ankara genelinde kentsel dönüşüm sürecini 5 güvenli adımda yönetiyoruz.
                        </p>
                    </Reveal>

                    {/* Hedef Görseldeki Geçmeli Ok Şeridi (Özet Akış) */}
                    <div className="max-w-5xl mx-auto mb-12 rounded-lg overflow-hidden shadow-[0_12px_30px_rgba(13,34,66,0.12)] border border-slate-300/80 grid md:grid-cols-3">
                        <div className="bg-white px-6 py-5 flex items-center justify-between border-b md:border-b-0 md:border-r border-slate-200">
                            <div className="flex items-center gap-3.5">
                                <span className="w-8 h-8 rounded-full bg-gradient-to-b from-[#f97316] to-[#d9530f] text-white font-bold text-sm flex items-center justify-center shrink-0 shadow">
                                    1
                                </span>
                                <span className="font-bold text-[#0d2242] text-sm sm:text-base">
                                    Bilgilerinizi Gönderin
                                </span>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-400 hidden md:block shrink-0" />
                        </div>

                        <div className="bg-[#34507b] text-white px-6 py-5 flex items-center justify-between border-b md:border-b-0 md:border-r border-white/15">
                            <div className="flex items-center gap-3.5">
                                <span className="w-8 h-8 rounded-full bg-white text-[#0d2242] font-bold text-sm flex items-center justify-center shrink-0 shadow">
                                    2
                                </span>
                                <span className="font-bold text-sm sm:text-base">
                                    72 Saatte Ön Analiz
                                </span>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-200 hidden md:block shrink-0" />
                        </div>

                        <div className="bg-[#12284c] text-white px-6 py-5 flex items-center gap-3.5">
                            <span className="w-8 h-8 rounded-full bg-white text-[#0d2242] font-bold text-sm flex items-center justify-center shrink-0 shadow">
                                3
                            </span>
                            <span className="font-bold text-sm sm:text-base">
                                Detaylı Rapor & Sözleşme Güvencesi
                            </span>
                        </div>
                    </div>

                    {/* 5 Adımda Güvenli Kentsel Dönüşüm Yol Haritası Kartları */}
                    <div className="max-w-6xl mx-auto">
                        <h3 className="text-lg sm:text-xl font-bold text-[#0d2242] text-center mb-6">
                            5 Adımda Güvenli Kentsel Dönüşüm Yol Haritası
                        </h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
                            {[
                                {
                                    step: "01",
                                    title: "Mevcut Durum Analizi ve Risk Tespiti",
                                    desc: "İmar durumu, yapı yaşı, arsa payı ve bölgesel veriler birlikte ele alınarak ilk tablo netleştirilir.",
                                },
                                {
                                    step: "02",
                                    title: "Stratejik Planlama ve Uygun Model",
                                    desc: "Bulunduğunuz bölge ve malik beklentileri doğrultusunda en uygun dönüşüm yaklaşımı belirlenir.",
                                },
                                {
                                    step: "03",
                                    title: "Teknik Şartname ve Müteahhit Seçimi",
                                    desc: "Tekliflerin kıyaslanabilmesi için teknik çerçeve ve müteahhit seçim kriterleri netleştirilir.",
                                },
                                {
                                    step: "04",
                                    title: "Hukuki Sözleşme ve Süreç Güvencesi",
                                    desc: "Hak kaybı yaşamamak için sözleşme yapısı, teminatlar ve kritik maddeler denetlenir.",
                                },
                                {
                                    step: "05",
                                    title: "Yapım Denetimi ve Anahtar Teslim",
                                    desc: "Uygulama aşamasında işin planlanan kalite, zaman ve teknik şartlara uygunluğu takip edilir.",
                                },
                            ].map((item, index) => (
                                <Reveal
                                    key={index}
                                    delay={index * 80}
                                    className="bg-white p-5 rounded-lg shadow-sm border border-slate-200/90 border-t-4 border-t-[#163563] hover:border-t-accent transition-all"
                                >
                                    <span className="text-xs font-extrabold tracking-widest text-accent uppercase block mb-2">
                                        ADIM {item.step}
                                    </span>
                                    <h4 className="text-base font-bold text-[#0d2242] mb-2 leading-snug">
                                        {item.title}
                                    </h4>
                                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                                        {item.desc}
                                    </p>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                HİZMETLERİMİZ (KOYU LACİVERT SİLÜET ÜZERİNDE CAM KARTLAR)
            ====================================================== */}
            <section className="relative py-20 lg:py-24 bg-[#0b1f3f] text-white overflow-hidden border-b border-slate-300/20">
                {/* Silik Şehir Silüeti Dokusu */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/home/ankara-donusum-hero.jpg"
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-cover opacity-10 mix-blend-luminosity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#091a36]/95 via-[#0f2952]/90 to-[#08162e]/95" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <Reveal className="text-center mb-14">
                        <div className="flex items-center justify-center gap-4 mb-3">
                            <span className="h-px w-12 sm:w-28 bg-slate-400/30" />
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                                Size Hangi Aşamada Destek Oluyoruz?
                            </h2>
                            <span className="h-px w-12 sm:w-28 bg-slate-400/30" />
                        </div>
                        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
                            Kentsel dönüşüm sürecinin her aşamasında, ihtiyacınıza uygun doğru adımı veriye dayalı olarak netleştiriyoruz.
                        </p>
                    </Reveal>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                        {[
                            {
                                title: "Ön Analiz",
                                desc: "Binanızın mevcut imar durumu, arsa payı dağılımı ve yapısal risklerinin ilk değerlendirmesini sunuyoruz.",
                                bullets: [
                                    "İmar Durumu & Emsal Kontrolü",
                                    "Arsa Payı Dağılım İncelemesi",
                                    "Bölgesel Dönüşüm Potansiyeli",
                                ],
                                href: "/on-analiz",
                                cta: "Analiz Al",
                                primary: true,
                            },
                            {
                                title: "Teklif Değerlendirme",
                                desc: "Müteahhitlerden gelen teklifleri yalnızca m² bazında değil, teknik ve finansal açıdan analiz ediyoruz.",
                                bullets: [
                                    "Maliyet & Paylaşım Oranı Kıyaslama",
                                    "Teknik Şartname Kalite Kontrolü",
                                    "Teminat & Finansal Yeterlilik",
                                ],
                                href: "/muteahhit",
                                cta: "Detayları İncele",
                                primary: true,
                            },
                            {
                                title: "Malik Uzlaşma Yönetimi",
                                desc: "Malikler arasındaki iletişim ve karar alma sürecini şeffaf, veriye dayalı koordinasyonla yönetiyoruz.",
                                bullets: [
                                    "Bağımsız Şerefiye Değerlemesi",
                                    "%51 Salt Çoğunluk Süreç Yönetimi",
                                    "Şeffaf Bilgilendirme Toplantıları",
                                ],
                                href: "/hizmetler",
                                cta: "Detayları İncele",
                                primary: false,
                            },
                            {
                                title: "Hukuki & Teknik Kalkan",
                                desc: "Sözleşmelerden devlet desteği başvurularına ve ruhsat takibine kadar tüm süreçte yanınızdayız.",
                                bullets: [
                                    "Noter Kat Karşılığı Sözleşme Denetimi",
                                    "Kira Yardımı & Destek Başvuruları",
                                    "Ruhsat ve Yapım Kalite Takibi",
                                ],
                                href: "/surec",
                                cta: "Süreç Detayları",
                                primary: false,
                            },
                        ].map((card, i) => (
                            <Reveal
                                key={i}
                                delay={i * 90}
                                className="rounded-lg border border-slate-300/25 bg-gradient-to-b from-[#173768]/60 to-[#0b1e3b]/80 backdrop-blur-md p-6 flex flex-col shadow-[0_15px_35px_rgba(3,10,24,0.45)] hover:border-slate-200/50 transition-all"
                            >
                                <h3 className="text-xl font-bold text-white pb-3 mb-4 border-b border-white/15">
                                    {card.title}
                                </h3>

                                <p className="text-slate-200/90 text-sm leading-relaxed mb-5">
                                    {card.desc}
                                </p>

                                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-100 mb-7 grow">
                                    {card.bullets.map((b, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5">
                                            <span className="text-accent-400 font-bold leading-5 shrink-0">▸</span>
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link href={card.href} className="mt-auto">
                                    <span
                                        className={`w-full inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md text-sm font-semibold transition-all ${
                                            card.primary
                                                ? "bg-gradient-to-b from-[#f97316] to-[#d9530f] hover:from-[#fb923c] hover:to-[#ea580c] text-white border border-orange-300/30 shadow-md"
                                                : "bg-[#091830]/80 hover:bg-white/15 text-white border border-slate-300/35"
                                        }`}
                                    >
                                        {card.cta}
                                        <ArrowRight className="w-4 h-4" />
                                    </span>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* =====================================================
                NELERİ KONTROL EDİYORUZ? + YAN YANA GÖRSEL VİTRİN
            ====================================================== */}
            <section className="relative py-20 bg-gradient-to-r from-[#091a36] via-[#122c56] to-[#1a3a6c] text-white border-b border-slate-300/20 overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center max-w-7xl mx-auto">
                        {/* Sol Sütun: Kontrol Listesi */}
                        <div className="lg:col-span-5">
                            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                                Kararı Şansa Bırakmıyoruz,
                                <span className="block text-accent-400 mt-1">
                                    Neleri Kontrol Ediyoruz?
                                </span>
                            </h2>

                            <p className="text-slate-200/90 text-sm sm:text-base mb-6 leading-relaxed">
                                Kentsel dönüşüm sürecinde yalnızca teklif oranlarını değil; haklarınızı, potansiyelinizi ve olası riskleri uçtan uca inceliyoruz:
                            </p>

                            <ul className="space-y-3.5 mb-8">
                                {[
                                    {
                                        title: "Arsa Payı ve Mevcut Durum",
                                        desc: "Mevcut yapı, arsa payı dağılımı ve şerefiye dengesi.",
                                    },
                                    {
                                        title: "Bölgesel İmar & Emsal Potansiyeli",
                                        desc: "İlçe bazlı güncel imar durumu ve maksimum kazanım.",
                                    },
                                    {
                                        title: "Müteahhit Teklif Yapısı Analizi",
                                        desc: "Görünen ve görünmeyen sözleşme farklarının kıyaslanması.",
                                    },
                                    {
                                        title: "Süreç ve Uygulama Riskleri",
                                        desc: "Zaman, teminat, bina tamamlama sigortası ve teknik şartname.",
                                    },
                                    {
                                        title: "Hak Kaybı İhtimali Denetimi",
                                        desc: "Eksik sözleşme maddelerine karşı tam hukuki/teknik koruma.",
                                    },
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 bg-[#08162e]/55 border border-white/10 rounded-md p-3.5">
                                        <span className="w-2 h-2 rounded-sm bg-accent-400 mt-2 shrink-0" />
                                        <div>
                                            <h3 className="text-sm sm:text-base font-semibold text-white">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <Link href="#hero-analysis-form">
                                <Button className="bg-gradient-to-b from-[#f97316] to-[#d9530f] hover:from-[#fb923c] hover:to-[#ea580c] text-white font-bold px-7 h-12 rounded-md border border-orange-300/30">
                                    Hemen Analiz Başlat
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>
                        </div>

                        {/* Sağ Sütun: Hedef Görseldeki Çift Çerçeveli Dönüşüm Karşılaştırma Vitrini */}
                        <div className="lg:col-span-7">
                            <div className="grid sm:grid-cols-2 gap-5 relative items-stretch">
                                {/* Sol Görsel Kartı */}
                                <Reveal className="rounded-lg overflow-hidden border border-slate-300/30 bg-[#0b1d3a] shadow-2xl flex flex-col">
                                    <div className="bg-gradient-to-r from-[#38537d] to-[#283f63] py-2.5 px-4 text-center border-b border-white/20">
                                        <span className="text-sm font-bold tracking-wide text-white uppercase">
                                            1. Teknik & Hukuki İnceleme
                                        </span>
                                    </div>
                                    <div className="relative aspect-[4/3] grow">
                                        <img
                                            src="/images/home/teknik-hukuki-analiz.jpg"
                                            alt="KD Ankara uzmanları teknik proje ve hukuki sözleşme inceliyor"
                                            width={600}
                                            height={450}
                                            loading="lazy"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="p-3.5 bg-[#091830] text-xs text-slate-200 text-center">
                                        72 saatte imar, emsal, maliyet ve sözleşme risk analizi
                                    </div>
                                </Reveal>

                                {/* Orta Geçiş Oku (Masaüstü) */}
                                <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-gradient-to-b from-[#f97316] to-[#d9530f] border-2 border-white items-center justify-center shadow-xl">
                                    <ArrowRight className="w-5 h-5 text-white" />
                                </div>

                                {/* Sağ Görsel Kartı */}
                                <Reveal delay={150} className="rounded-lg overflow-hidden border border-slate-300/30 bg-[#0b1d3a] shadow-2xl flex flex-col">
                                    <div className="bg-gradient-to-r from-[#163563] to-[#0f274c] py-2.5 px-4 text-center border-b border-white/20">
                                        <span className="text-sm font-bold tracking-wide text-accent-300 uppercase">
                                            2. Güvenli & Değerli Yaşam
                                        </span>
                                    </div>
                                    <div className="relative aspect-[4/3] grow">
                                        <img
                                            src="/images/home/ankara-yasam-dokusu.jpg"
                                            alt="Ankara kentsel dönüşüm sonrası yeşil alanlar ve güvenli konutlar"
                                            width={800}
                                            height={600}
                                            loading="lazy"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="p-3.5 bg-[#091830] text-xs text-slate-200 text-center">
                                        Hak kaybı olmadan depreme dayanıklı, yüksek değerli konutlar
                                    </div>
                                </Reveal>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                NEDEN KD ANKARA + 2026 ANKARA VERİ TABLOSU (GEO & SEO)
            ====================================================== */}
            <section className="py-20 bg-white border-b border-slate-200">
                <div className="container mx-auto px-4">
                    {/* Neden KD Ankara? 3 Sütun Kurumsal Kutu */}
                    <Reveal className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#0d2242] mb-2">
                            Neden KD Ankara Danışmanlık?
                        </h2>
                        <p className="text-slate-600 font-medium">
                            Sürecinizi Şansa Değil, Bağımsız Uzmanlığa Bırakın
                        </p>
                    </Reveal>

                    <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-20">
                        <Reveal className="bg-[#f8fafc] p-7 rounded-lg border border-slate-200 border-t-4 border-t-[#0d2242] shadow-sm">
                            <div className="w-12 h-12 bg-[#0d2242] rounded-lg flex items-center justify-center text-white mb-5">
                                <ShieldCheck className="w-6 h-6 text-accent-400" />
                            </div>
                            <h3 className="text-lg font-bold text-[#0d2242] mb-3">
                                Tamamen Şeffaf ve Tarafsız Yönetim
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                Biz müteahhit değil, <strong>sizin tarafınızdaki</strong> danışmanlarız. Görüşmelerde mülk sahiplerinin hak ve menfaatlerini gözetir, her aşamada şeffaf raporlama sunarız.
                            </p>
                        </Reveal>

                        <Reveal className="bg-[#f8fafc] p-7 rounded-lg border border-slate-200 border-t-4 border-t-accent shadow-sm">
                            <div className="w-12 h-12 bg-[#0d2242] rounded-lg flex items-center justify-center text-white mb-5">
                                <Scale className="w-6 h-6 text-accent-400" />
                            </div>
                            <h3 className="text-lg font-bold text-[#0d2242] mb-3">
                                Uçtan Uca Teknik ve Hukuki Kalkan
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                Zemin etüdünden karot alımına, <strong>hak kaybını önlemeye yönelik</strong> sözleşme kontrollerinden ruhsat takibine kadar teknik ve hukuki süreçlerin koordinasyonunu sağlıyoruz.
                            </p>
                        </Reveal>

                        <Reveal className="bg-[#f8fafc] p-7 rounded-lg border border-slate-200 border-t-4 border-t-[#0d2242] shadow-sm">
                            <div className="w-12 h-12 bg-[#0d2242] rounded-lg flex items-center justify-center text-white mb-5">
                                <MapPin className="w-6 h-6 text-accent-400" />
                            </div>
                            <h3 className="text-lg font-bold text-[#0d2242] mb-3">
                                Ankara İmar Mevzuatına Hakimiyet
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                <Link href="/cankaya-kentsel-donusum" className="text-[#0d2242] font-semibold underline decoration-accent/50 hover:text-accent">Çankaya</Link>,{" "}
                                <Link href="/yenimahalle-kentsel-donusum" className="text-[#0d2242] font-semibold underline decoration-accent/50 hover:text-accent">Yenimahalle</Link>,{" "}
                                <Link href="/kecioren-kentsel-donusum" className="text-[#0d2242] font-semibold underline decoration-accent/50 hover:text-accent">Keçiören</Link> ve{" "}
                                <Link href="/sincan-kentsel-donusum" className="text-[#0d2242] font-semibold underline decoration-accent/50 hover:text-accent">Sincan</Link> gibi ilçelerdeki imar yapısını ve bölgesel farklılıkları dikkate alarak değerlendirme yapıyoruz.
                            </p>
                        </Reveal>
                    </div>

                    {/* Ankara Kentsel Dönüşüm Vizyonu & 2026 GEO Veri Tablosu */}
                    <div className="max-w-4xl mx-auto">
                        <div className="prose prose-slate max-w-none">
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#0d2242] mb-5">
                                Ankara&apos;da Kentsel Dönüşümün Yeni Vizyonu: KD Ankara
                            </h2>

                            <p className="text-slate-700 leading-relaxed">
                                Ankara kentsel dönüşüm süreci, 6306 sayılı Kanun kapsamındaki güncel yasal kurallar, ilçe bazlı imar emsalleri ve şerefiye dengesi gözetilerek veriye dayalı şekilde yönetilmelidir.{" "}
                                <Link href="/cankaya-kentsel-donusum" className="text-[#0d2242] font-semibold underline decoration-accent/50 underline-offset-4 hover:text-accent">
                                    Çankaya kentsel dönüşüm
                                </Link>{" "}
                                projelerinden{" "}
                                <Link href="/yenimahalle-kentsel-donusum" className="text-[#0d2242] font-semibold underline decoration-accent/50 underline-offset-4 hover:text-accent">
                                    Yenimahalle kentsel dönüşüm
                                </Link>{" "}
                                ve{" "}
                                <Link href="/sincan-kentsel-donusum" className="text-[#0d2242] font-semibold underline decoration-accent/50 underline-offset-4 hover:text-accent">
                                    Sincan kentsel dönüşüm
                                </Link>{" "}
                                bölgelerine kadar her parselde farklı imar ve paylaşım modelleri ortaya çıkar. Ücretsiz ön analiz sonrasında talep edilmesi halinde;{" "}
                                <Link href="/tools/emsal" className="text-[#0d2242] font-semibold underline hover:text-accent">
                                    imar ve emsal analizi
                                </Link>
                                ,{" "}
                                <Link href="/tools/maliyet" className="text-[#0d2242] font-semibold underline hover:text-accent">
                                    maliyet projeksiyonu
                                </Link>
                                , paylaşım simülasyonu ve bağımsız şerefiye değerlemesini içeren kapsamlı <strong>&quot;Stratejik Dönüşüm Raporu&quot;</strong> 72 saat içinde hazırlanır.
                            </p>

                            {/* GEO: 2026 Ankara Özet Veri Tablosu */}
                            <div className="not-prose my-10 overflow-hidden rounded-lg border border-slate-300 shadow-sm">
                                <div className="bg-gradient-to-r from-[#0b1d3a] to-[#163563] px-6 py-4 text-white border-b border-slate-300/20">
                                    <h3 className="text-base sm:text-lg font-bold">
                                        Ankara Kentsel Dönüşüm 2026 Temel Verileri (Özet)
                                    </h3>
                                    <p className="text-xs text-slate-300 mt-1">
                                        6306 sayılı Kanun, 7471 sayılı düzenleme ve Ankara güncel piyasa göstergeleri
                                    </p>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm text-slate-700">
                                        <tbody className="divide-y divide-slate-200">
                                            <tr className="bg-white">
                                                <th className="px-6 py-4 font-semibold text-[#0d2242] w-1/3">Karar Çoğunluğu</th>
                                                <td className="px-6 py-4">Arsa payı bazında <strong>%51 salt çoğunluk</strong> (7471 sayılı Kanun ile 2/3 şartı kaldırıldı).</td>
                                            </tr>
                                            <tr className="bg-[#f8fafc]">
                                                <th className="px-6 py-4 font-semibold text-[#0d2242]">Riskli Yapı Başvurusu</th>
                                                <td className="px-6 py-4">Tek bir kat malikinin başvurusu yeterlidir; tebligat sonrası <strong>15 gün</strong> itiraz hakkı ve kesinleşme sonrası <strong>60+30 gün</strong> tahliye süresi bulunur.</td>
                                            </tr>
                                            <tr className="bg-white">
                                                <th className="px-6 py-4 font-semibold text-[#0d2242]">Ankara Kira Yardımı (2026)</th>
                                                <td className="px-6 py-4">Ev sahiplerine aylık <strong>6.500 TL</strong> (riskli yapılarda 18 ay, riskli/rezerv alanlarda 48 aya kadar), kiracılara tek seferlik <strong>13.000 TL</strong>, sınırlı ayni hak sahiplerine <strong>32.500 TL</strong>.</td>
                                            </tr>
                                            <tr className="bg-[#f8fafc]">
                                                <th className="px-6 py-4 font-semibold text-[#0d2242]">Destek Başvuru Süresi</th>
                                                <td className="px-6 py-4">Tahliye veya yıkım tarihinden itibaren en geç <strong>1 yıl</strong> içinde başvurulmalıdır.</td>
                                            </tr>
                                            <tr className="bg-white">
                                                <th className="px-6 py-4 font-semibold text-[#0d2242]">Ortalama Kat Karşılığı Oranları</th>
                                                <td className="px-6 py-4">Çankaya <strong>%50 – %55</strong>, Yenimahalle &amp; Batıkent <strong>%45 – %52</strong>, Keçiören <strong>%45 – %50</strong> bandındadır (parsele ve emsale göre değişir).</td>
                                            </tr>
                                            <tr className="bg-[#f8fafc]">
                                                <th className="px-6 py-4 font-semibold text-[#0d2242]">Sözleşme Geçerlilik Şartı</th>
                                                <td className="px-6 py-4">Kat karşılığı inşaat sözleşmeleri mutlaka <strong>noterde düzenleme şeklinde</strong> yapılmalı, ruhsat öncesi <strong>Bina Tamamlama Sigortası</strong> veya yasal teminat sağlanmalıdır.</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-[#0d2242] mt-8 mb-3">
                                Mahalle Bazlı Uzmanlık: Çankaya&apos;dan Keçiören&apos;e
                            </h3>
                            <p className="text-slate-700 leading-relaxed">
                                Ayrancı, Bahçelievler ve Gaziosmanpaşa gibi merkezi bölgelerde parsel bazlı yüksek değerleme öne çıkarken, Batıkent veya{" "}
                                <Link href="/kecioren-kentsel-donusum" className="text-[#0d2242] font-semibold underline decoration-accent/50 underline-offset-4 hover:text-accent">
                                    Keçiören kentsel dönüşüm
                                </Link>{" "}
                                alanlarında ada bazlı değerlendirmeler gündeme gelir. Her mülkü kendi konumu, deprem güvenliği ve güncel imar verileri üzerinden analiz ediyoruz.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                ÜCRETSİZ ÖN ANALİZ FORM BÖLÜMÜ (CRM BAĞLANTILI)
            ====================================================== */}
            <section id="hero-analysis-form" className="py-20 bg-gradient-to-b from-[#0b1d3a] to-[#10294e] text-white scroll-mt-20 border-b border-slate-300/20">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
                        <div className="lg:col-span-5">
                            <span className="text-accent-400 font-semibold uppercase tracking-wider text-xs block mb-2">
                                Bağımsız Uzman Değerlendirmesi
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug">
                                Binanız İçin Ücretsiz Ön Analiz Başlatın
                            </h2>
                            <p className="text-slate-200/90 text-sm sm:text-base leading-relaxed mb-6">
                                Formu doldurun; uzman ekibimiz parselinizin imar durumunu, kat karşılığı potansiyelini ve dönüşüm yol haritasını inceleyip size ulaşsın.
                            </p>
                            <div className="space-y-3 text-sm text-slate-200 border-t border-white/15 pt-6">
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-accent-400 shrink-0" />
                                    <span>KD Ankara müteahhit değildir; yalnızca mülk sahiplerini korur.</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-accent-400 shrink-0" />
                                    <span>Hiçbir taahhüt veya ücret gerektirmez.</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7 text-gray-900">
                            <HomepageAnalysisForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                CASE STUDIES & FAQ
            ====================================================== */}
            <CaseStudies />
            <FAQSection />

            {/* =====================================================
                ALT ÇAĞRI BANDI (HEDEF GÖRSELDEKİ ÇERÇEVELİ LACİVERT KUTU)
            ====================================================== */}
            <section className="py-16 bg-[#081730] border-t border-slate-300/15">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto rounded-lg border border-slate-300/25 bg-gradient-to-b from-[#15315c] to-[#0c1f3d] p-8 sm:p-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                            72 Saatte Ön Analiziniz Hazır!
                        </h2>
                        <p className="text-slate-200/90 mb-7 max-w-xl mx-auto text-sm sm:text-base">
                            Binanızın mevcut durumu, dönüşüm potansiyeli veya müteahhit teklif süreciyle ilgili bağımsız değerlendirme almak için hemen başvurun.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/on-analiz">
                                <Button
                                    size="lg"
                                    className="bg-gradient-to-b from-[#f97316] to-[#d9530f] hover:from-[#fb923c] hover:to-[#ea580c] text-white font-bold h-12 px-8 rounded-md border border-orange-300/30 shadow-lg w-full sm:w-auto"
                                >
                                    Hemen Başvurun
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>

                            <TrackedWhatsAppLink>
                                <Button
                                    size="lg"
                                    className="bg-gradient-to-b from-[#2ea843] to-[#1f7f31] hover:from-[#34bd4c] hover:to-[#25963a] text-white font-bold h-12 px-8 rounded-md border border-green-300/30 shadow-lg w-full sm:w-auto"
                                >
                                    WhatsApp İletişim
                                </Button>
                            </TrackedWhatsAppLink>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}