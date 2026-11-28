import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        question: "Ankara'da kentsel dönüşüm süreci ne kadar sürer?",
        answer: "Ankara'da kentsel dönüşüm süreci binanın büyüklüğüne ve maliklerin uzlaşma hızına göre değişir. Ön analiz, riskli yapı tespiti, teknik şartname ve noter sözleşmesi aşamaları ortalama 3-6 ay; ruhsat alımı ve inşaatın anahtar teslim tamamlanması ise genellikle 12-18 ay sürer. Bağımsız danışmanlık desteği ile malik uzlaşması ve teklif eleme aşamaları önemli ölçüde hızlanır."
    },
    {
        question: "Kentsel dönüşümde karar almak için 2/3 çoğunluk mu, %51 çoğunluk mu gerekir?",
        answer: "7471 sayılı Kanun ile 6306 sayılı Kanun'daki eski 2/3 çoğunluk şartı kaldırılmıştır. Güncel mevzuata göre parsellerin birleştirilmesi, müteahhit seçimi ve kat karşılığı inşaat sözleşmesi şartlarına arsa payı bazında salt çoğunluk (%50+1 / %51) ile karar verilmektedir. Karara katılmayan maliklerin hisseleri yasal süreç dahilinde açık artırma ile satışa çıkarılabilir."
    },
    {
        question: "2026 Ankara kentsel dönüşüm kira yardımı ne kadar ve kimler faydalanabilir?",
        answer: "2026 yılı itibarıyla Ankara'da riskli yapısını anlaşma ile tahliye eden ev sahiplerine aylık 6.500 TL kira yardımı ödenmektedir (riskli yapılarda 18 ay, riskli ve rezerv yapı alanlarında 48 aya kadar). Kiracılara tek seferlik 13.000 TL taşınma desteği, sınırlı ayni hak sahiplerine ise tek seferlik 32.500 TL ödeme yapılır. Başvurunun tahliye veya yıkım tarihinden itibaren en geç 1 yıl içinde yapılması zorunludur."
    },
    {
        question: "Ankara'da kat karşılığı oranları ilçe bazında ortalama ne kadar?",
        answer: "Kat karşılığı paylaşım oranları parselin emsal (KAKS) değerine, konumuna ve arsa rayicine göre değişir. Ankara genelinde ortalama paylaşım oranları Çankaya'da (Ayrancı, Bahçelievler, Gaziosmanpaşa) %50-%55, Yenimahalle ve Batıkent'te %45-%52, Keçiören'de ise %45-%50 bandındadır. Kesin oran için parsel bazlı imar, maliyet ve şerefiye analizi yapılmalıdır."
    },
    {
        question: "Riskli yapı raporu alındıktan sonra itiraz ve tahliye süreci nasıl işler?",
        answer: "6306 sayılı Kanun kapsamında tek bir kat malikinin başvurusuyla riskli yapı tespiti başlatılabilir. Raporun muhtarlık ilanıyla tebliğinden itibaren tapu maliklerinin 15 gün içinde itiraz hakkı vardır. Riskli yapı kararı kesinleştikten sonra tahliye için ilk olarak 60 gün, ihtiyaç halinde ek 30 gün olmak üzere toplam 90 gün yasal süre tanınır."
    },
    {
        question: "Müteahhit seçiminde ve sözleşmede nelere dikkat edilmeli?",
        answer: "Arsa payı karşılığı inşaat sözleşmesi geçerlilik şartı olarak mutlaka noterde düzenleme şeklinde yapılmalıdır. Müteahhidin sadece yüksek paylaşım oranı vermesi yeterli değildir; yapı ruhsatı öncesi Bina Tamamlama Sigortası veya banka teminat mektubu sunması, müteahhit payı satışlarının inşaat ilerleme seviyesine göre kademelendirilmesi ve detaylı teknik şartname eklenmesi hak kaybını önler."
    },
    {
        question: "KD Ankara bir müteahhit firması mı, yoksa bağımsız danışmanlık mı?",
        answer: "KD Ankara bir inşaat veya müteahhitlik firması değildir ve inşaat yapmaz. Yalnızca arsa ve mülk sahiplerinin haklarını korumak üzere imar/emsal analizi, şerefiye raporu, müteahhit teklif karşılaştırması, sözleşme denetimi ve malik uzlaşma yönetimi sunan %100 bağımsız bir kentsel dönüşüm danışmanlık merkezidir. İlk adım olarak 24 saat içinde ücretsiz ön analiz raporu hazırlanır."
    }
];

export default function FAQSection() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "inLanguage": "tr-TR",
        "mainEntity": faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return (
        <section className="py-24 bg-gray-50">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Sıkça Sorulan Sorular</h2>
                    <p className="text-gray-600 text-lg">
                        Ankara kentsel dönüşüm süreciyle ilgili en çok merak edilenleri güncel 2026 mevzuatıyla yanıtlıyoruz.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <details
                            key={index}
                            open={index === 0}
                            className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                        >
                            <summary className="w-full list-none px-6 py-5 flex items-center justify-between focus:outline-none cursor-pointer [&::-webkit-details-marker]:hidden">
                                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                                <ChevronDown
                                    className="w-5 h-5 text-accent shrink-0 transition-transform duration-300 group-open:rotate-180"
                                />
                            </summary>
                            <div className="px-6 pb-5 pt-0 text-gray-600 leading-relaxed border-t border-gray-50">
                                {faq.answer}
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}