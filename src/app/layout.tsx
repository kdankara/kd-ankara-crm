import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "sonner";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
    subsets: ["latin-ext"],
    display: "swap",
    variable: "--font-sans",
});

const SITE_URL = "https://kdankara.com";
const SITE_NAME = "KD Ankara";

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PERSON_ID = `${SITE_URL}/#goktug-usta`;

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),

    title: {
        default: "Ankara Kentsel Dönüşüm Danışmanlığı & Emsal Hesaplama | KD Ankara",
        template: "%s | KD Ankara",
    },

    description:
        "Ankara kentsel dönüşüm danışmanlığı, imar ve emsal analizi, arsa payı değerlendirmesi, müteahhit teklif karşılaştırması ve süreç yönetimi.",

    applicationName: SITE_NAME,

    authors: [{ name: "Göktuğ Usta", url: `${SITE_URL}/hakkimizda` }],

    keywords: [
        "ankara kentsel dönüşüm danışmanlığı",
        "çankaya riskli yapı tespiti",
        "yenimahalle kentsel dönüşüm kira yardımı",
        "ankara kentsel dönüşüm",
        "emsal hesaplama",
        "inşaat maliyeti",
        "müteahhit fizibilite",
        "kentsel dönüşüm",
        "riskli yapı",
        "imar analizi",
    ],

    verification: {
        google: "WAo-ceGZkKpht-bq4xf3cGPbM6ig4QlfbqzgtlI38jo",
    },

    openGraph: {
        type: "website",
        locale: "tr_TR",
        url: SITE_URL,
        siteName: SITE_NAME,
        title: "Ankara Kentsel Dönüşüm Danışmanlığı & Emsal Hesaplama | KD Ankara",
        description:
            "Ankara'da kentsel dönüşüm sürecinizi teknik, hukuki ve stratejik açıdan değerlendirin. Ücretsiz ön analiz ile binanızın dönüşüm potansiyelini keşfedin.",
        images: [
            {
                url: "/assets/logo.png",
                width: 1200,
                height: 630,
                alt: "KD Ankara Kentsel Dönüşüm Danışmanlığı",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Ankara Kentsel Dönüşüm Danışmanlığı | KD Ankara",
        description:
            "Ankara'da kentsel dönüşüm, emsal, arsa payı ve müteahhit teklif değerlendirme danışmanlığı.",
        images: ["/assets/logo.png"],
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },

    icons: {
        icon: "/favicon.ico",
    },
};

/* ===== SCHEMA.ORG: Birleşik @graph (Entity & E-E-A-T) ===== */
const globalSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Person",
            "@id": PERSON_ID,
            name: "Göktuğ Usta",
            jobTitle: "Kurucu & Kentsel Dönüşüm Danışmanı",
            url: `${SITE_URL}/hakkimizda`,
            worksFor: {
                "@id": BUSINESS_ID,
            },
            knowsAbout: [
                "Kentsel dönüşüm danışmanlığı",
                "6306 sayılı kanun",
                "Kat karşılığı inşaat sözleşmesi",
                "İmar ve emsal analizi",
                "Şerefiye ve arsa payı değerleme",
            ],
            sameAs: [
                "https://www.linkedin.com/in/g%C3%B6ktu%C4%9F-usta-2007993a8/",
            ],
        },
        {
            "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
            "@id": BUSINESS_ID,
            name: "KD Ankara - Kentsel Dönüşüm Danışmanlığı",
            alternateName: ["KD Ankara", "Kentsel Dönüşüm Ankara"],
            url: SITE_URL,
            logo: {
                "@type": "ImageObject",
                "@id": `${SITE_URL}/#logo`,
                url: `${SITE_URL}/assets/logo.png`,
                width: 512,
                height: 512,
            },
            image: [`${SITE_URL}/assets/logo.png`],
            description:
                "Ankara'da mülk sahipleri için bağımsız kentsel dönüşüm danışmanlığı, riskli yapı rehberliği, imar ve emsal analizi, maliyet projeksiyonu, müteahhit teklif değerlendirme ve malik uzlaşma yönetimi.",
            disambiguatingDescription:
                "KD Ankara bir inşaat veya müteahhitlik firması değildir; yalnızca arsa ve mülk sahiplerinin haklarını koruyan bağımsız bir kentsel dönüşüm danışmanlık merkezidir.",
            telephone: "+90 312 236 10 17",
            email: "info@kdankara.com",
            priceRange: "₺₺",
            founder: {
                "@id": PERSON_ID,
            },
            address: {
                "@type": "PostalAddress",
                streetAddress: "Konutkent Mahallesi 2987. Sokak No:18",
                addressLocality: "Çankaya",
                addressRegion: "Ankara",
                postalCode: "06810",
                addressCountry: "TR",
            },
            geo: {
                "@type": "GeoCoordinates",
                latitude: 39.87619840902843,
                longitude: 32.66279052508028,
            },
            openingHours: ["Mo-Fr 09:00-18:00", "Sa 10:00-14:00"],
            areaServed: [
                {
                    "@type": "City",
                    name: "Ankara",
                    sameAs: "https://www.wikidata.org/wiki/Q3640",
                },
                { "@type": "AdministrativeArea", name: "Çankaya" },
                { "@type": "AdministrativeArea", name: "Yenimahalle" },
                { "@type": "AdministrativeArea", name: "Keçiören" },
                { "@type": "AdministrativeArea", name: "Sincan" },
                { "@type": "AdministrativeArea", name: "Etimesgut" },
            ],
            knowsAbout: [
                "Kentsel dönüşüm danışmanlığı",
                "6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun",
                "Riskli yapı tespiti rehberliği",
                "İmar analizi ve emsal (KAKS) hesaplama",
                "Arsa payı ve şerefiye analizi",
                "Kat karşılığı inşaat sözleşmesi denetimi",
                "İnşaat maliyet projeksiyonu",
                "Müteahhit teklif değerlendirmesi",
                "Malik uzlaşma yönetimi",
                "Teknik şartname hazırlığı",
            ],
            hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "KD Ankara Kentsel Dönüşüm Danışmanlık Hizmetleri",
                itemListElement: [
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "Ücretsiz Kentsel Dönüşüm Ön Analizi",
                            url: `${SITE_URL}/on-analiz`,
                            provider: { "@id": BUSINESS_ID },
                            areaServed: { "@type": "City", name: "Ankara" },
                        },
                    },
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "İmar ve Emsal Analizi",
                            url: `${SITE_URL}/hizmetler`,
                            provider: { "@id": BUSINESS_ID },
                            areaServed: { "@type": "City", name: "Ankara" },
                        },
                    },
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "Müteahhit Teklif Değerlendirme ve Sözleşme Denetimi",
                            url: `${SITE_URL}/hizmetler`,
                            provider: { "@id": BUSINESS_ID },
                            areaServed: { "@type": "City", name: "Ankara" },
                        },
                    },
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "Malik Uzlaşma Yönetimi ve Şerefiye Analizi",
                            url: `${SITE_URL}/hizmetler`,
                            provider: { "@id": BUSINESS_ID },
                            areaServed: { "@type": "City", name: "Ankara" },
                        },
                    },
                ],
            },
            sameAs: [
                "https://www.instagram.com/kentsel_donusum_ankara/",
                "https://www.facebook.com/profile.php?id=61587153058423",
            ],
            contactPoint: [
                {
                    "@type": "ContactPoint",
                    telephone: "+90 312 236 10 17",
                    contactType: "customer service",
                    areaServed: "TR",
                    availableLanguage: ["Turkish"],
                },
                {
                    "@type": "ContactPoint",
                    telephone: "+90 533 682 09 42",
                    contactType: "sales",
                    areaServed: "TR",
                    availableLanguage: ["Turkish"],
                },
            ],
        },
        {
            "@type": "WebSite",
            "@id": WEBSITE_ID,
            url: SITE_URL,
            name: SITE_NAME,
            description:
                "Ankara kentsel dönüşüm danışmanlığı, imar ve emsal analizi ve ücretsiz hesaplama araçları.",
            publisher: {
                "@id": BUSINESS_ID,
            },
            inLanguage: "tr-TR",
        },
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="tr" className={inter.variable}>
            <head>
                <link rel="preconnect" href="https://www.googletagmanager.com" />
                <link rel="dns-prefetch" href="https://www.google-analytics.com" />

                {/* Schema.org Birleşik JSON-LD */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(globalSchema),
                    }}
                />
            </head>

            <body className="font-sans antialiased text-gray-900 bg-white">
                {children}
                <Toaster richColors position="top-right" />

                {/* Google Analytics */}
                <Script
                    src="https://www.googletagmanager.com/gtag/js?id=G-31TP8L19HS"
                    strategy="afterInteractive"
                />
                <Script id="google-analytics" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'G-31TP8L19HS');
                        gtag('config', 'AW-17925410465');
                    `}
                </Script>

                <WhatsAppButton />
            </body>
        </html>
    );
}