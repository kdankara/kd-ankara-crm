import { ShieldCheck, Calculator, TrendingUp, FileText } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export const BLOG_POSTS = [
  // --- 1. MAKALE: RİSKLİ YAPI TESPİTİ ---
  {
    slug: 'ankara-riskli-yapi-tespiti-sureci',
    category: 'Hukuki Rehber',
    title: "Ankara'da Riskli Yapı Tespiti: 6306 Sayılı Kanun Kapsamında Yasal Haklarınız",
    description: "Ankara kentsel dönüşüm sürecinde 6306 sayılı kanun kapsamında riskli yapı tespiti, %51 çoğunluk kuralı ve yasal haklarınız için KD Ankara bağımsız danışmanlık rehberi.",
    date: '4 Eylül 2026',
    readTime: '8 dk okuma',
    isFeatured: true,
    highlightBadge: 'YENİ & GÜNCEL MEVZUAT',
    metric: '%51 Çoğunluk Kuralı',
    badgeColor: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    icon: FileText,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed text-lg">
        <p>
          Ankara'nın özellikle Çankaya, Altındağ ve Mamak gibi köklü yerleşim bölgelerinde bulunan yaşlı yapı stoku, kentsel dönüşüm süreci adımlarının kaçınılmaz bir ihtiyaç haline geldiğini net bir şekilde ortaya koymaktadır. Ancak bu sürecin en kritik ve geri dönülemez eşiği olan riskli yapı tespiti aşaması, mülk sahipleri için çoğunlukla hukuki ve idari belirsizliklerle doludur.
        </p>
        <p>
          Afet risklerini önceden bertaraf etmek amacıyla hayata geçirilen 6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun, mülk sahiplerine haklarını korumaları için çok önemli yasal güvenceler tanımaktadır. Ankara kentsel dönüşüm sahasında tamamen rasyonel verilere dayalı, bağımsız analizler sunan <strong>KD Ankara</strong> olarak, riskli yapı tespiti sürecinde sahip olduğunuz yasal hakları ve bu hakları koruma yollarını güncel mevzuat hükümleriyle birlikte masaya yatırıyoruz.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Riskli Yapı Tespiti Nasıl Yapılır ve Süreç Nasıl Başlar?</h3>
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>Tek Bir Malikle Başvuru Yeterlidir:</strong> Kanunun 3. maddesi uyarınca, kat mülkiyeti veya kat irtifakı kurulmuş binalarda süreç, maliklerden yalnızca birinin başvurusu ile resmi olarak başlayabilir. Diğer maliklerin rızası aranmaz.</li>
          <li><strong>Yetkili Kuruluşlar:</strong> Başvurular, Kentsel Dönüşüm Başkanlığı tarafından lisanslandırılmış kamu kurumlarına, üniversitelere veya özel yapı denetim firmalarına yapılır.</li>
          <li><strong>Tapu Şerhi ve Tebligat:</strong> İnceleme sonucunda bina riskli bulunursa tapuya şerh düşülür. Muhtarlıktaki 15 günlük ilanın son günü, tüm hak sahiplerine tebliğ yapılmış sayılır.</li>
        </ul>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Tebligattan Sonra Haklarınız: 15 Günlük Resmi İtiraz Hakkı</h3>
        <p>
          Uygulama Yönetmeliği'nin 7. maddesine göre; tebligatın son gününden itibaren <strong>15 gün içinde</strong> Kentsel Dönüşüm Müdürlüğü'ne itiraz edilebilir. İtirazlar 7 kişilik bağımsız bir Teknik Heyet tarafından karara bağlanır. Kiracıların itiraz hakkı yoktur, sadece tapu malikleri itiraz edebilir.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Yeni Dönem: %51 Salt Çoğunluk Yasası</h3>
        <p>
          7471 sayılı Kanun ile eski 2/3 kuralı kaldırılmıştır. Artık parsellerin birleştirilmesi, müteahhit seçimi ve sözleşme şartlarına, paydaşların sahip oldukları hisseleri oranında <strong>salt çoğunluğu (%51)</strong> ile karar verilmektedir. Karara katılmayanların payları açık artırma ile satılır.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Tahliye ve Yıkım Süreci</h3>
        <p>
          Riskli yapı tespiti kesinleştiğinde maliklere tahliye için ilk olarak 60 gün süre verilir. İhtiyaç halinde 30 günlük ek süre tanınır. Toplam <strong>90 günlük yasal sürede</strong> yapı tahliye edilmezse, elektrik ve su kesilerek kolluk kuvveti desteği ile zorunlu yıkım gerçekleştirilir.
        </p>

        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 mt-10">
          <h4 className="text-xl font-bold text-amber-900 mb-3">KD Ankara: Tamamen Bağımsız Strateji Ortağınız</h4>
          <p className="text-amber-800 text-base">
            KD Ankara bir inşaat firması ya da müteahhit değildir; bizler asla inşaat yapmayız. Mülk sahiplerinin haklarını müteahhitlere karşı koruyan bağımsız bir danışmanlık merkezidir. Yalnızca sizden hizmet bedeli (daire başı sabit ücret veya projeden %1-%2 komisyon) alarak, hiçbir müteahhide gebe kalmadan hakkınızı savunuruz.
          </p>
        </div>
      </div>
    )
  },

  // --- 2. MAKALE: MÜTEAHHİT SÖZLEŞMELERİ ---
  {
    slug: 'muteahhit-sozlesmeleri-kiritik-hukuki-maddeler',
    category: 'Müteahhit Seçimi',
    title: 'Kentsel Dönüşümde Müteahhit Sözleşmeleri: Arsa Sahibini Koruyan Kritik Hukuki Maddeler',
    description: "Ankara'da arsa payı karşılığı inşaat sözleşmelerinde haklarınızı koruyacak bina tamamlama sigortası, salt çoğunluk ve sözleşme feshi gibi kritik hukuki güvenceler.",
    date: '5 Eylül 2026',
    readTime: '7 dk okuma',
    isFeatured: false,
    badgeColor: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    icon: TrendingUp,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed text-lg">
        <p>
          Ankara'da binanızın ekonomik ömrünü tamamladığını düşünüyor veya deprem güvenliği açısından endişe duyuyorsanız, kentsel dönüşüm süreci hayatınızın en önemli kararlarından biridir. Ancak bu yola çıkarken mülk sahiplerinin en büyük çekincesi, müteahhitlerle yapılacak sözleşmelerde hak kaybına uğramak ve inşaatın yarım kalması gibi risklerle karşılaşmaktır.
        </p>
        <p>
          Bu rehberimizde, <strong>KD Ankara Kentsel Dönüşüm Danışmanlığı'nın</strong> üst düzey danışmanlık perspektifiyle, arsa sahiplerinin haklarını koruyan en kritik hukuki maddeleri ve kanuni güvenceleri inceliyoruz. Özellikle Ankara'nın kalbi niteliğindeki bölgelerde bir Çankaya riskli yapı dönüşüm projesini yönetirken yasal dayanakları bilmek ve profesyonel bir <strong>Ankara kentsel dönüşüm danışmanlığı</strong> almak sizi telafisi imkansız zararlardan koruyacaktır.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Kat Karşılığı İnşaat Sözleşmesinin Hukuki Niteliği ve Şekil Şartı</h3>
        <p>
          Halk arasında "Kat Karşılığı İnşaat Sözleşmesi" olarak bilinen, hukuki literatürde ise "Arsa Payı Karşılığı İnşaat Sözleşmesi" olarak adlandırılan bu sözleşmeler, karma nitelikli bir eser sözleşmesidir. Türk Borçlar Kanunu kapsamında karşılıklı borç yükleyen bu yapıda; arsa sahibi arsa payını devretmeyi, müteahhit ise bunun karşılığında imar planı ve teknik şartnameye uygun inşaat yapmayı yüklenir.
        </p>
        <p>
          Burada dikkat edilmesi gereken en önemli husus <strong>resmi şekil şartıdır</strong>. Yargıtay kararlarında ve ilgili kanunlarda açıkça belirtildiği üzere, bu sözleşmelerin geçerliliği noterde "düzenleme" şeklinde yapılmasına bağlıdır. Noter huzurunda düzenleme şeklinde yapılmayan adi yazılı sözleşmeler kesin olarak hükümsüzdür ve hukuken hiçbir geçerliliği yoktur.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Karar Alma Eşiğinde Yeni Dönem: Salt Çoğunluk (%50+1)</h3>
        <p>
          Kentsel dönüşüm projelerinde geçmişte aranan üçte iki (2/3) çoğunluk şartı karar alma süreçlerini ciddi oranda tıkamaktaydı. Ancak 6306 sayılı Kanun'un 6. maddesinde yapılan son yasal düzenlemeler uyarınca, parsellerin tevhit edilmesi, yeniden bina yaptırılması, payların satışı veya kat karşılığı sözleşme akdedilmesi gibi kararlar artık arsa payı bazında <strong>salt çoğunluk (%50+1)</strong> ile alınabilmektedir.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Arsa Sahibini Koruyan Kritik Hukuki Güvenceler</h3>
        <div className="space-y-6 mt-6 pl-5 border-l-4 border-amber-500 bg-slate-50 p-6 rounded-r-2xl">
          <div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">1. Bina Tamamlama Sigortası Zorunluluğu</h4>
            <p className="text-base">İnşaatın yarım kalması veya müteahhidin finansal darboğaza girmesi riskine karşı en büyük güvenceniz Bina Tamamlama Sigortasıdır. 6306 sayılı Kanun uyarınca, müteahhidin yapı ruhsatı almadan önce bu sigortayı veya belirlenen diğer teminatları sağlaması zorunludur.</p>
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">2. Müteahhit Payına Düşen Dairelerin Satışının Kademelendirilmesi</h4>
            <p className="text-base">Müteahhidin hak edeceği bölümleri hemen satıp projeyi terk etmesini engellemek için, satışlar inşaatın ilerleme seviyesine göre idarenin izniyle yapılabilir. Tamamlanma oranında veya üzerindeki bir satış için tüm arsa sahiplerinin onayı şarttır.</p>
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">3. Müteahhitten Kaynaklı Gecikmelerde Sözleşmenin Resen Feshi</h4>
            <p className="text-base">Müteahhitten kaynaklanan nedenlerle 1 yıl içinde işe başlanmamışsa veya iş durdurulup en az 6 aydır devam edilmiyorsa, sözleşmelerin feshi için arsa paylarının salt çoğunluğu ile karar alınabilir. İhtara rağmen işe başlanmazsa sözleşmeler resen feshedilmiş sayılır.</p>
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">4. Üçüncü Kişilerin Borçlarından Dolayı Haciz ve Tedbir Yasağı</h4>
            <p className="text-base">Müteahhide devredilen taşınmazlar üzerinde, malikler adına kat irtifakı kuruluncaya kadar, müteahhidin üçüncü kişilere olan borçlarından dolayı haciz ve tedbir uygulanamaz. Bu hayati madde, arsanızın yasal olarak bloke edilmesini engeller.</p>
          </div>
        </div>

        <div className="bg-amber-50 p-6 md:p-8 rounded-2xl border border-amber-200 mt-10">
          <h4 className="text-2xl font-extrabold text-amber-900 mb-4">Ücretsiz Ön Danışmanlık</h4>
          <p className="text-amber-800 text-base mb-4">
            Kentsel dönüşüm süreci sadece bir inşaat projesi değil; İmar Hukuku, Borçlar Hukuku ve Kentsel Dönüşüm Hukuku'nun sentezinden oluşan son derece karmaşık bir yasal süreçtir. Sözleşme içeriğinde bırakılacak en ufak boşluklar, gelecekte telafisi mümkün olmayan mülkiyet kayıplarına ve ciddi finansal zararlara yol açabilir.
          </p>
          <p className="text-amber-900 text-base font-semibold">
            Ankara genelinde, özellikle de Çankaya bölgesinde mülkünüzün değerini korumak ve süreci yasal güvenceler altında tamamlamak istiyorsanız tek başınıza hareket etmeyin. KD Ankara Kentsel Dönüşüm Danışmanlığı olarak, uzman ekibimizle sürecin her adımında yanınızdayız. Güvenli bir model kurgulamak için hemen iletişime geçin.
          </p>
        </div>
      </div>
    )
  },

  // --- 3. MAKALE: KİRA YARDIMI VE KREDİ ŞARTLARI ---
  {
    slug: '2026-kentsel-donusum-kira-yardimi',
    category: 'Mevzuat & Teşvikler',
    title: '2026 Kentsel Dönüşüm Kira Yardımı ve Kredi Şartları: Mevzuata Göre Kimler Faydalanabilir?',
    description: "Ankara'da kentsel dönüşüm kira yardımı şartları, 2026 güncel tutarları (6.500 TL), 1 yıllık hak düşürücü süre ve kredi detayları hakkında kapsamlı rehber.",
    date: '6 Eylül 2026',
    readTime: '6 dk okuma',
    isFeatured: false,
    badgeColor: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    icon: ShieldCheck,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed text-lg">
        <p>
          Türkiye’nin aktif deprem kuşağında yer alması, yaşlanan yapı stokunun güvenli hale getirilmesini hayati bir beka meselesi haline getirmektedir. Bu doğrultuda yürütülen kentsel dönüşüm süreci, sadece binaların yıkılıp yeniden yapılması değil; hak sahiplerine sunulan hukuki, idari ve finansal desteklerle yönetilen çok boyutlu bir operasyondur. Sürecin en kritik mali destek mekanizmalarını ise devlet tarafından sağlanan kira yardımları ve kentsel dönüşüm kredileri oluşturmaktadır.
        </p>
        <p>
          Özellikle Ankara genelinde mülkünü dönüştürmek isteyen vatandaşlarımız için mevzuat şartlarını bilmek ve doğru adımları atmak büyük önem taşımaktadır. Bir <strong>Çankaya riskli yapı</strong> projesini yönetirken ya da genel olarak Ankara’da haklarınızı kaybetmeden bu desteklerden faydalanabilmek için yasal sınırları doğru analiz etmek gerekir. <strong>KD Ankara Kentsel Dönüşüm Danışmanlığı</strong> olarak bu rehberimizde, en güncel mevzuat ve kanun hükümleri çerçevesinde kira yardımı ve kredi şartlarını tüm detaylarıyla mercek altına alıyoruz. Profesyonel bir <strong>Ankara kentsel dönüşüm danışmanlığı</strong> alarak bu süreci nasıl sıfır riskle tamamlayabileceğinizi keşfedin.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">6306 Sayılı Kanun Kapsamında Kira Yardımı Şartları</h3>
        <p>
          6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun uyarınca, anlaşma ile tahliye edilen riskli yapılardaki hak sahiplerine geçici barınma giderlerini karşılamak amacıyla hibe niteliğinde kira yardımı yapılabilmektedir.
        </p>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-3">Kira Yardımından Kimler Yararlanabilir?</h4>
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>Konut veya İşyeri Malikleri (Ev Sahipleri):</strong> Tapuda bağımsız bölümün sahibi olan kişiler.</li>
          <li><strong>Kiracılar:</strong> Riskli yapıda tahliye tarihinden önce fiilen ikamet eden veya işyeri işletenler.</li>
          <li><strong>Sınırlı Ayni Hak Sahipleri:</strong> İntifa gibi haklarla taşınmazda oturanlar.</li>
        </ul>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2025-2026 Güncel Kira Yardımı Tutarları ve Süreleri</h3>
        <p>Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından yapılan düzenlemelerle kira yardımı miktarları illere ve hak sahipliği statüsüne göre güncellenmiştir.</p>

        <div className="space-y-4 mt-6 pl-5 border-l-4 border-blue-500 bg-slate-50 p-6 rounded-r-2xl">
          <h4 className="text-xl font-bold text-slate-900 mb-2">Ankara’da Uygulanan Kira Desteği Limitleri</h4>
          <p className="text-base">Ankara, kentsel dönüşüm kira desteği sınıflandırmasında ikinci grupta yer almakta olup güncel ödeme tutarları şu şekildedir:</p>
          <ul className="list-disc pl-6 space-y-2 text-base">
            <li><strong>Malikler (Ev Sahipleri) İçin:</strong> Aylık 6.500 TL kira desteği sağlanır.</li>
            <li><strong>Kiracılar İçin:</strong> Taşınma desteği niteliğinde tek seferlik 13.000 TL (aylık bedelin 2 katı) ödeme yapılır.</li>
            <li><strong>Sınırlı Ayni Hak Sahipleri İçin:</strong> Bir defaya mahsus olmak üzere tek seferlik 32.500 TL (aylık bedelin 5 katı) ödenir.</li>
          </ul>
        </div>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-3">Kira Desteği Ödeme Süreleri</h4>
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>Riskli Yapılarda:</strong> Maliklere yapılan aylık ödemelerin süresi standart olarak 18 ay ile sınırlıdır.</li>
          <li><strong>Riskli ve Rezerv Yapı Alanlarında:</strong> Bu alanlardaki projelerde kira yardımı süresi en fazla 48 aya kadar uzatılabilmektedir.</li>
          <li><strong>Kiracılar ve Ayni Hak Sahipleri:</strong> Bu gruptakilere ödemeler her koşulda tek seferlik (taşınma yardımı) olarak gerçekleştirilir.</li>
        </ul>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Kira Yardımı Başvurusunda Hayati Kurallar ve "1 Yıl" Sınırı</h3>
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>1 Yıllık Hak Düşürücü Süre:</strong> Kira yardımı başvurularının, riskli yapının tahliye edildiği veya yıkıldığı tarihten itibaren en geç 1 yıl içinde yapılması zorunludur. Bu sürenin geçirilmesi durumunda hak tamamen kaybolur.</li>
          <li><strong>Mükerrer Ödeme Yasağı:</strong> Aynı bağımsız bölüm için birden fazla ödeme yapılmaz. Ayrıca, aynı kişiye ait aynı türden birden fazla taşınmaz için yardım alınamaz (bir konut ve bir işyeri için ayrı ayrı başvuru hariç).</li>
          <li><strong>Kredi ile Birlikte Kullanılamama Kuralı:</strong> 6306 sayılı Kanun kapsamında faiz destekli kredi kullanan hak sahipleri, aynı bağımsız bölüm için ayrıca kira yardımı alamazlar.</li>
          <li><strong>İkametgah ve Fatura Şartı:</strong> Kiracıların yardımdan faydalanabilmesi için riskli yapıda fiilen ikamet ediyor olması ve bunu tahliye tarihinden en geç 3 ay öncesine ait faturalarla (elektrik, su, doğalgaz vb.) belgelemesi şarttır.</li>
          <li><strong>Ziraat Bankası Koşulu:</strong> Tüm ödemeler Ziraat Bankası üzerinden yapılmaktadır; vadesiz bir hesap bulunmalıdır.</li>
        </ul>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Kentsel Dönüşüm Kredisi ve Faiz Desteği Şartları</h3>
        <p>
          Konutunu kendi imkanları ile yapmak veya edinmek isteyen hak sahiplerine, bankalardan kullanacakları krediler için Dönüşüm Projeleri Özel Hesabı'ndan karşılanmak üzere faiz desteği sağlanabilmektedir.
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>Bu kapsamda kullanılan krediler, konut finansmanı amaçlı kredilerden sayılır.</li>
          <li>Devlet destekli bu kredilerin usul ve esasları Cumhurbaşkanınca belirlenmektedir.</li>
          <li><strong>Yarısı Bizden Kampanyası İstisnası:</strong> Yalnızca İstanbul'da uygulanan bu kampanyada 875.000 TL hibe, 875.000 TL kredi desteği sunulmaktadır. (Şu an için sadece İstanbul sınırları içerisinde geçerlidir).</li>
        </ul>

        <div className="bg-amber-50 p-6 md:p-8 rounded-2xl border border-amber-200 mt-10">
          <h4 className="text-2xl font-extrabold text-amber-900 mb-4">Ücretsiz Ön Danışmanlık</h4>
          <p className="text-amber-800 text-base mb-4">
            Kentsel dönüşüm, sadece teknik bir inşaat faaliyeti değil; imar haklarından tapu şerhlerine, salt çoğunluk (%50+1) kararlarından kira ve kredi sözleşmelerine kadar uzanan çok katmanlı bir hukuki süreçtir. Başvuru aşamasındaki en ufak bir usul hatası veya süre kaçırılması, kira yardımınızın iptal edilmesine veya kredi hakkınızın yanmasına neden olabilir.
          </p>
          <p className="text-amber-900 text-base font-semibold">
            Ankara’da, özellikle Çankaya riskli yapı projelerinde mülkünüzün değerini ve haklarınızı korumak için süreci tek başınıza yönetmek zorunda değilsiniz. KD Ankara Kentsel Dönüşüm Danışmanlığı olarak, kentsel dönüşüm alanında uzmanlaşmış ekibimizle yanınızdayız. Hak ettiğiniz devlet desteklerini eksiksiz almak için ücretsiz ön analiz hizmetimizden hemen faydalanın!
          </p>
        </div>
      </div>
    )
  },

  // --- 4. MAKALE: KAT KARŞILIĞI VE ŞEREFİYE ---
  {
    slug: 'ankara-kat-karsiligi-oranlari-serefiye-hesaplama',
    category: 'Piyasa & Emsal Analizi',
    title: 'Ankara Kat Karşılığı Oranları ve Şerefiye Adaleti (2026 Rehberi)',
    description: "Ankara'da Çankaya, Keçiören ve Yenimahalle bölgesel kat karşılığı paylaşım oranları, şerefiye hesaplama kriterleri ve mülk sahiplerinin arsa payı hakkaniyeti.",
    date: '4 Eylül 2026',
    readTime: '6 dk okuma',
    isFeatured: false,
    badgeColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    icon: Calculator,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed text-lg">
        <p>
          Ankara kentsel dönüşüm pazarında kat maliklerinin en sık karşı karşıya kaldığı ihtilaf, müteahhitler ile yapılan kat karşılığı paylaşım oranları ve daire dağılımındaki şerefiye dengesizliğidir.
        </p>
        <p>
          Gerek Çankaya'nın yüksek değerli arsalarında gerekse Keçiören ve Yenimahalle'nin yoğun konut dokusunda, doğru analiz edilmeyen paylaşım oranları mülk sahiplerine ciddi mali kayıplar yaşatmaktadır. <strong>KD Ankara Kentsel Dönüşüm Danışmanlığı</strong> olarak, bölgesel emsal oranlarını ve bilimsel şerefiye kriterlerini mercek altına alıyoruz.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Bölgesel Ankara Kat Karşılığı Paylaşım Oranları</h3>
        <p>
          Arsa rayiç bedelleri, imar durumları ve lokasyonel alım gücüne göre Ankara’daki paylaşım oranları bölgesel bazda değişiklik göstermektedir:
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>Çankaya (Ayrancı, Bahçelievler, Gaziosmanpaşa):</strong> Yüksek arsa rayiç değerleri ve yüksek metrekare satış fiyatları nedeniyle kat karşılığı paylaşım oranları %50 - %55 bandında seyretmektedir.</li>
          <li><strong>Keçiören (Etlik, İncirli, Subayevleri):</strong> Yoğun yapılaşma ve parsel ölçeğindeki sınırlamalardan dolayı paylaşım oranları ortalama %45 - %50 seviyesindedir.</li>
          <li><strong>Yenimahalle & Batıkent:</strong> Geniş parsel ve site bazlı dönüşüm alanlarında kat karşılığı paylaşımları %45 - %52 aralığında şekillenmektedir.</li>
        </ul>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. Şerefiye Hesaplamasında Yapılan Hukuki ve Teknik Hatalar</h3>
        <p>
          Sadece kat numarasına ve cepheye bakılarak yapılan yüzeysel paylaşımlar, dönüşüm sonrasında mülk sahipleri arasında hukuki uzlaşmazlıklara yol açar. Bilimsel bir şerefiye raporunda şu parametreler mutlaka yer almalıdır:
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>Manzara ve Cephe Açısı:</strong> Güney/Doğu cephe avantajları, gün ışığı alma süreleri ve kapanmaz ön cephe değer katsayıları.</li>
          <li><strong>Kat Yüksekliği ve Gürültü İndeksi:</strong> Alt katlar ile üst katlar arasındaki bağımsız bölüm değerleme farkları.</li>
          <li><strong>Net Kullanım Alanı ve Eklentiler:</strong> Mimari projelerdeki net/brüt metrekare oranları ile kapalı otopark, depo gibi eklenti kullanım hakları.</li>
        </ul>

        <div className="bg-amber-50 p-6 md:p-8 rounded-2xl border border-amber-200 mt-10">
          <h4 className="text-2xl font-extrabold text-amber-900 mb-4">KD Ankara Bağımsız Şerefiye Analizi</h4>
          <p className="text-amber-800 text-base mb-4">
            Müteahhit sözleşmesine imza atmadan önce binanıza özel bağımsız bir <strong>Şerefiye Raporu</strong> ve <strong>Arsa Payı Uygunluk Analizi</strong> hazırlatmanız, kat malikleri arasındaki anlaşmazlıkları %100 oranında engeller.
          </p>
          <p className="text-amber-900 text-base font-semibold">
            Müteahhitlerden tamamen bağımsız, tarafsız ve bilimsel verilere dayalı paylaşım raporu almak için hemen KD Ankara uzman ekibiyle iletişime geçin.
          </p>
        </div>
      </div>
    )
  },

  // --- 5. MAKALE: ANKARA KENTSEL DÖNÜŞÜM SSS REHBERİ ---
  {
    slug: 'ankara-kentsel-donusum-sss-rehberi',
    category: 'Hukuki Rehber',
    title: 'Ankara Kentsel Dönüşüm Sık Sorulan Sorular: Kapsamlı Rehber',
    description: "Ankara kentsel dönüşüm sürecinin başlangıcı, 6306 sayılı Kanun hakları, riskli yapı tespiti ve itiraz süresi, %50+1 çoğunluk, müteahhit seçimi ve şerefiye rehberi.",
    date: '29 Kasım 2026',
    readTime: '9 dk okuma',
    isFeatured: false,
    badgeColor: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    icon: ShieldCheck,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed text-lg">
        <p>
          Ankara&apos;da kentsel dönüşüme ilişkin sorular çoğunlukla binanın riskli yapı tespiti, yasal haklar, müteahhit seçimi ve süreç yönetimi etrafında toplanır. Bu sorulara verilen yanıtlar, dönüşüm sürecinin her aşamasında dikkat edilmesi gereken kritik noktaları ortaya koyar. Ankara&apos;da binanızın 6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun kapsamında riskli yapı tespitine tabi olup olmadığını belirlemenin ardından kat malikleri arsa payı bazında salt çoğunlukla karar alır, yetkin bir müteahhit seçilir ve süreç yıkım izninden anahtar teslimine dek kurumsal denetim altında yürütülür. <strong>KD Ankara - Kentsel Dönüşüm Danışmanlığı</strong> olarak Çankaya, Yenimahalle, Keçiören ve Etimesgut başta olmak üzere Ankara genelinde mülk sahiplerine bu sürecin her adımında teknik, hukuki ve stratejik destek sağlıyoruz; 500&apos;den fazla başarılı bina analizi deneyimimizle haklarınızın güvence altına alınması önceliğimizdir.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Ankara&apos;da kentsel dönüşüm süreci nasıl başlar?</h3>
        <p>
          Ankara&apos;da kentsel dönüşüm, binanın riskli yapı olarak tescil ettirilmesiyle başlar. Süreç sırasıyla şu adımlardan oluşur:
        </p>
        <ol className="list-decimal pl-6 space-y-3">
          <li><strong>Riskli yapı tespiti:</strong> Lisanslı bir kurum ya da teknik ekip tarafından yapı incelenir; rapor ilgili Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü&apos;ne sunulur.</li>
          <li><strong>Tebligat ve itiraz süresi:</strong> Riskli yapı kararı malikler ve ilgili taraflara tebliğ edilir; itiraz hakkı tebliğ tarihinden itibaren on beş günle sınırlıdır.</li>
          <li><strong>Kat malikleri kararı:</strong> Arsa payı itibarıyla salt çoğunlukla (%50+1) dönüşüm kararı alınır.</li>
          <li><strong>Müteahhit seçimi ve sözleşme:</strong> Teklifler karşılaştırılır, noter onaylı sözleşme imzalanır.</li>
          <li><strong>Yıkım, inşaat ve teslim:</strong> Ruhsat alındıktan sonra yıkım gerçekleşir; inşaat tamamlanıp iskan belgesi çıkarılır.</li>
        </ol>
        <p>
          Her adımda yapılan hatalar hem zaman hem hak kaybına yol açabilir. <Link href="/on-analiz" className="text-amber-700 font-semibold underline hover:text-amber-600">KD Ankara</Link> danışmanlarıyla görüşerek sürecin başından itibaren doğru zeminde ilerlemenizi sağlayabilirsiniz.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">6306 Kanunu kapsamında mülk sahiplerine tanınan haklar neler?</h3>
        <p>
          6306 sayılı Kanun, riskli yapı kapsamına giren binaların maliklerine bir dizi koruyucu hak ve devlet desteği sunar. Bunların başında kira yardımı gelir: taşınma sürecinde mülk sahibi olmayan kiracılar dahil hak sahipleri belirli koşullarla devlet destekli kira ve taşınma yardımından yararlanabilir. Bunun yanı sıra indirimli KDV oranı avantajı ve çeşitli harç muafiyetleri kanun kapsamında tanımlanmıştır.
        </p>
        <p>
          Mülk sahiplerinin en sık gözden kaçırdığı nokta, bu desteklerin otomatik olarak değil başvuruyla alınabileceğidir. Başvuru süreçlerinin doğru ve zamanında yürütülmesi, hak kaybını önlemenin temel koşuludur. KD Ankara olarak devlet destekleri başvuru takibini Tam Süreç Yönetimi hizmetimizin ayrılmaz bir parçası olarak sunuyoruz.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Riskli yapı tespiti nasıl yapılır, kim yaptırabilir?</h3>
        <p>
          Riskli yapı tespiti, Çevre, Şehircilik ve İklim Değişikliği Bakanlığı bünyesindeki Kentsel Dönüşüm Başkanlığı tarafından lisanslandırılmış kurum veya kuruluşlar tarafından yapılabilir. Lisanslı kuruluşların güncel listesine Bakanlık&apos;ın resmi portalı üzerinden ulaşılabilir. Tespit için mülk sahibi tek başına başvurabilir; tüm kat maliklerinin mutabakatı zorunlu değildir.
        </p>
        <p>
          Tespit raporu, binanın taşıyıcı sistem performansını değerlendirir; zemin etüdü, beton numunesi analizi ve deprem yönetmeliğine uyumluluk incelemesini kapsar. TSE standartları ve 2018 Deprem Yönetmeliği kriterleri bu süreçteki teknik referanslardır.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Riskli yapı kararına itiraz yapılabilir mi?</h3>
        <p>
          Evet. Riskli yapı kararına itiraz, tebliğ tarihinden itibaren on beş gün içinde yapılmalıdır; bu süre hak düşürücü niteliktedir. İtiraz, Bakanlık&apos;ın belirlediği teknik heyet tarafından incelenir. İtiraz sürecinde bağımsız teknik destek almak, hak kayıplarını önler. İtiraz dilekçesi yazılı olarak Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü&apos;ne sunulmalıdır. İtirazın reddedilmesi hâlinde, tebliğden itibaren otuz gün içinde idare mahkemesinde iptal davası açma hakkı da saklıdır.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Riskli yapı tespitinden sonra kiracılar ne yapmalıdır?</h3>
        <p>
          Kiracılar, riskli yapı tespitinin ardından yasal tahliye süreleri (60 gün ve ek 30 gün) içinde taşınmak zorunda kalabilir. Kanun kapsamındaki kira ve taşınma yardımlarından yararlanıp yararlanamayacakları, tahliye öncesi ikamet ve başvuru şartlarının eksiksiz yerine getirilmesine bağlıdır. KD Ankara danışmanlarımız bu konuda kiracı ve mülk sahibi arasındaki süreci birlikte yönetmektedir.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Kat malikleri anlaşamadığında ne olur?</h3>
        <p>
          Dönüşüm kararı için arsa payı bazında salt çoğunluk yeterlidir; oybirliği aranmaz. 2026 itibarıyla yürürlükte olan düzenlemeyle bu oran, önceki üçte iki çoğunluktan hisseleri oranında paydaşların salt çoğunluğuna (%50+1) indirilmiştir. Karara katılmayan azınlıktaki malikler, önce arsa paylarını diğer maliklere devretmeye davet edilir. Belirlenen süre içinde anlaşma sağlanamazsa bu hissedar payları kanunda öngörülen usulle rayiç bedel üzerinden satışa çıkarılabilir.
        </p>
        <p>
          Bu süreç hukuki açıdan oldukça hassastır. Azınlık hissedarların haklarını korumak ya da çoğunluk kararını doğru uygulamak için sözleşme kontrolü ve noter süreçlerinin dikkatle yürütülmesi gerekir. KD Ankara&apos;nın hukuki danışmanlık kapsamı tam da bu kritik aşamayı güvence altına almak için tasarlanmıştır.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Müteahhit seçerken nelere dikkat edilmelidir?</h3>
        <p>
          Müteahhit seçimi, kentsel dönüşüm sürecinin en kritik kararlarından biridir. Fiyat odaklı değil, güvence odaklı bir değerlendirme yapılması gerekir. Dikkat edilmesi gereken başlıca unsurlar şunlardır:
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>Referans ve tamamlanmış proje geçmişi:</strong> Benzer büyüklükte binalarda tamamladığı projeler somut olarak incelenmelidir.</li>
          <li><strong>Mali güç ve teminat araçları:</strong> Banka Teminat Mektubu, İnşaat Tamamlama Sigortası ve Sorumluluk Sigortaları sözleşmeye dahil edilmelidir.</li>
          <li><strong>Sözleşme şeffaflığı:</strong> Metrekare paylaşım tabloları, şerefiye hesapları ve teslim takvimi net biçimde yazılı olmalıdır.</li>
          <li><strong>Bağımsız denetim:</strong> Tekliflerin ve uygulama kalitesinin müteahhitten bağımsız teknik ve hukuki kriterlerle denetlenmesi tercih edilmelidir.</li>
        </ul>
        <p>
          KD Ankara olarak müteahhit bağımsızlığımız en temel ilkemizdir; hiçbir inşaat firmasıyla ticari ilişkimiz bulunmaz ve teklif değerlendirmelerini yalnızca mülk sahiplerinin çıkarı doğrultusunda yaparız. <Link href="/muteahhit" className="text-amber-700 font-semibold underline hover:text-amber-600">Müteahhit değerlendirme</Link> ve <Link href="/tools/paylasim" className="text-amber-700 font-semibold underline hover:text-amber-600">paylaşım simülatörü</Link> araçlarımızla teklifleri önceden kıyaslayabilirsiniz.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Şerefiye ve paylaşım tabloları nasıl hazırlanır?</h3>
        <p>
          Şerefiye hesabı, aynı binadaki farklı konumlardaki dairelerin birbirinden farklı değerlerini dikkate alarak yeni bağımsız bölümlerin adil biçimde dağıtılmasını sağlar. Bu hesapların hatalı yapılması, ileride kat malikleri arasında ciddi anlaşmazlıklara neden olabilir. KD Ankara&apos;nın <Link href="/on-analiz" className="text-amber-700 font-semibold underline hover:text-amber-600">Detaylı Dönüşüm Raporu</Link> bu tabloları 72 saat içinde hazırlar.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Ankara&apos;da hangi bölgeler kentsel dönüşüme öncelikli olarak dahil edilmektedir?</h3>
        <p>
          Ankara&apos;da kentsel dönüşüm faaliyetleri, özellikle eski yapı stokunun yoğun olduğu ilçelerde hız kazanmaktadır. <Link href="/cankaya-kentsel-donusum" className="text-amber-700 font-semibold underline hover:text-amber-600">Çankaya</Link> ilçesinde Dikmen ve Çukurambar gibi geçmişte yoğun gecekondu dönüşümü yaşanan alanlarda eski yapı stoku hâlâ dönüşüm potansiyeli taşımaktadır; <Link href="/yenimahalle-kentsel-donusum" className="text-amber-700 font-semibold underline hover:text-amber-600">Yenimahalle</Link>&apos;de eski ahşap konutlar ve <Link href="/kecioren-kentsel-donusum" className="text-amber-700 font-semibold underline hover:text-amber-600">Keçiören</Link>&apos;de kamu konutlarının yanı sıra Etimesgut&apos;ta da geniş bir dönüşüm potansiyeli bulunmaktadır. KD Ankara olarak bu başlıca bölgelerde uzmanlaşmış danışmanlık sunmaktayız.
        </p>
        <p>
          Her bina ve arsa özelinde imar analizi yapılmadan hangi dönüşüm modelinin uygulanacağı bilinemez. Bazı parseller ada bazlı birleşme etüdüne uygunken, bazılarında bağımsız dönüşüm daha avantajlıdır. KD Ankara&apos;nın Ücretsiz Ön Analiz hizmeti tam olarak bu soruyu yanıtlamak için tasarlanmıştır: binanızın imar durumu, arsa payı dağılımı ve yapısal riskleri veriye dayalı olarak değerlendirilir.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Sık Sorulan Kısa Cevaplar</h3>
        <div className="space-y-4">
          <p>
            <strong>KD Ankara&apos;nın ücretsiz ön analizi neleri kapsar?</strong> Ücretsiz Ön Analiz; binanın resmi imar durumu ve KAKS analizi, bölgesel emsal artışı potansiyeli, ada bazlı birleşme etüdü, 6306 sayılı Kanun kapsamındaki haklarınıza ilişkin bilgilendirme ve ön fizibilite raporunu kapsar. Herhangi bir maliyet olmaksızın sürecin gerçekçi bir tablosunu çıkarmanızı sağlar.
          </p>
          <p>
            <strong>Ankara&apos;da kentsel dönüşüm süreci ne kadar sürer?</strong> Riskli yapı tespitinden anahtar teslimine kadar geçen süre binanın büyüklüğüne, kat malikleri arasındaki mutabakat hızına ve inşaat koşullarına göre farklılaşır. Genel bir çerçeve için <Link href="/tools/takvim" className="text-amber-700 font-semibold underline hover:text-amber-600">süreç ve takvim aracımızı</Link> inceleyebilir ve KD Ankara danışmanlarıyla görüşebilirsiniz; zira her projenin imar durumu ve yapısal koşulları özgündür.
          </p>
          <p>
            <strong>Müteahhitten bağımsız danışmanlık almanın faydası nedir?</strong> KD Ankara hiçbir müteahhit firmayla ticari bağı olmayan bağımsız bir kentsel dönüşüm danışmanlık merkezidir; bu sayede sözleşme denetimi, hakediş onayı ve kalite takibi aşamalarında yalnızca mülk sahibinin çıkarını savunur.
          </p>
          <p>
            <strong>İndirimli KDV avantajından kimler yararlanabilir?</strong> 6306 sayılı Kanun kapsamındaki kentsel dönüşüm projelerinde belirli koşulları taşıyan konut satışları indirimli KDV oranından yararlanabilir. Bu avantajın uygulanıp uygulanamayacağı projenin yasal statüsüne, konutun net alanına ve başvurunun doğru yapılmasına bağlıdır. KD Ankara, Tam Süreç Yönetimi hizmeti kapsamında bu başvuruları mülk sahipleri adına takip etmektedir.
          </p>
          <p>
            <strong>Dönüşüm sözleşmesine hangi maddeler mutlaka dahil edilmelidir?</strong> Dönüşüm sözleşmesinde; projenin yasal statüsü, konut ve ticari alanların kesin metrekareleri, paylaşım ve şerefiye hesapları, teslimat tarihleri, müteahhidin teminat araçları (Banka Teminat Mektubu, Sigorta), yapım denetimi sorumluluğu, ihtilaf çözüm mekanizmaları ve fiyat revizyon koşulları yer almalıdır. Bu maddelerin net ve yasaya uygun yazılması, ileriki anlaşmazlıkları önler.
          </p>
        </div>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">İlgili Kaynaklar</h3>
        <p>
          Ankara&apos;da kentsel dönüşüm süreci hakkında daha fazla bilgi almak için Çevre, Şehircilik ve İklim Değişikliği Bakanlığı resmi sitesini ziyaret edebilirsiniz. Riskli yapı tespiti yapan lisanslı kuruluşların güncel listesine ise Kentsel Dönüşüm Başkanlığı&apos;nın resmi sayfası aracılığıyla erişim sağlanabilir.
        </p>

        <div className="bg-amber-50 p-6 md:p-8 rounded-2xl border border-amber-200 mt-10">
          <h4 className="text-2xl font-extrabold text-amber-900 mb-3">Binanız İçin Ücretsiz Ön Analiz Başlatın</h4>
          <p className="text-amber-800 text-base">
            Ada/parsel ve bina bilgilerinizi paylaşarak imar, emsal ve süreç potansiyelinizi şeffaf bir ön analizle değerlendirin.
          </p>
        </div>
      </div>
    )
  },

  // --- 6. MAKALE: 2026 KENTSEL DÖNÜŞÜM DEVLET DESTEKLERİ ---
  {
    slug: '2026-kentsel-donusum-devlet-destekleri',
    category: 'Mevzuat & Teşvikler',
    title: '2026 Kentsel Dönüşüm Devlet Destekleri: Mülk Sahiplerinin Bilmesi Gereken Her Şey',
    description: "2026 kentsel dönüşüm devlet destekleri, kira yardımı ve taşınma desteği, faiz desteği, %1 KDV avantajı, riskli yapı tespiti şartı ve başvuru adımları rehberi.",
    date: '29 Kasım 2026',
    readTime: '8 dk okuma',
    isFeatured: false,
    badgeColor: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    icon: ShieldCheck,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed text-lg">
        <p>
          2026 kentsel dönüşüm devlet destekleri, 6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun kapsamında kira yardımı, taşınma desteği, faiz desteği ve %1 KDV avantajı gibi somut finansal imkânları kapsamaktadır. Bu destekler yalnızca riskli yapı tespiti yaptırmış ve yasal süreci doğru yürüten mülk sahipleri ile kiracılar için geçerlidir. Süreci doğru başlatmak, hangi desteği alabileceğinizi doğrudan belirler.
        </p>

        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 mb-3">İçindekiler</h3>
          <ol className="list-decimal pl-6 space-y-1.5 text-base text-slate-700">
            <li>2026 kentsel dönüşümde devlet destekleri nelerdir?</li>
            <li>Kira yardımı ve taşınma desteğine kimler başvurabilir?</li>
            <li>%1 KDV avantajı nasıl çalışır?</li>
            <li>Riskli yapı tespiti olmadan destek alınabilir mi?</li>
            <li>Devlet desteklerinden yararlanmak için süreci nasıl yönetmelisiniz?</li>
            <li>Sık Sorulan Sorular</li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. 2026 Kentsel Dönüşümde Devlet Destekleri Nelerdir?</h3>
        <p>
          2026 kentsel dönüşüm devlet destekleri; kira yardımı, taşınma desteği, faiz desteği ve KDV indirimi olmak üzere ana başlıklar altında Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından sunulmaktadır. Her birinin kapsamı ve başvuru koşulları farklıdır; bu nedenle destekleri tek bir paket gibi değil, ayrı ayrı değerlendirmek gerekir. <Link href="/tools/destek" className="text-amber-700 font-semibold underline hover:text-amber-600">Kira yardımı ve destek hesaplama aracımızla</Link> ön bilgi alabilirsiniz.
        </p>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-2">Kira Yardımı Nedir ve Nasıl Başvurulur?</h4>
        <p>
          Kira yardımı, 6306 sayılı Kanun kapsamında riskli olduğu tespit edilen yapının tahliye edilmesi nedeniyle hak sahiplerine sağlanan mali destektir. Tutarları ve ödeme sürelerini Bakanlık belirler; başvuru, riskli yapı tespiti kesinleşip tahliye ve yıkım adımları ilerledikten sonra yasal süre içinde yapılır.
        </p>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-2">Taşınma Desteği Kapsamı ve Başvuru Şartları</h4>
        <p>
          6306 sayılı Kanun kapsamında riskli yapı ilan edilip tahliye edilen binada fiilen oturan kiracılara tek seferlik taşınma desteği sağlanır. Kamuoyunda &ldquo;kira yardımı&rdquo; ve &ldquo;taşınma yardımı&rdquo; ifadeleri çoğu zaman aynı anlamda kullanılsa da mevzuatta farklı ödeme türleri bulunmaktadır.
        </p>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-2">Faiz Desteği Koşulları</h4>
        <p>
          Dönüşüm kapsamında alınan konut kredilerinde faiz desteği uygulanabilmektedir. Bankalar aracılığıyla kullandırılan bu destek, belirli koşulları karşılayan mülk sahiplerine yöneliktir. Faiz desteğinin geçerli olabilmesi için kredinin 6306 kapsamında onaylı bir projede kullanılması ve borçlunun tanımlanan kredi limitleri içinde kalması gerekir.
        </p>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-2">%1 KDV Avantajı ve Uygulanma Alanları</h4>
        <p>
          Kentsel dönüşüm kapsamında gerçekleştirilen projelerde satılan konutlar için belirli şartların sağlanması halinde %1 KDV oranı uygulanmaktadır; 1 Nisan 2022 tarihinden itibaren konut teslimlerinde KDV oranları yeniden düzenlenmiş, ancak kentsel dönüşüm kapsamındaki konutlar için %1 oranı korunmuştur. Bu avantaj, özellikle kat karşılığı inşaat modelinde oldukça belirleyici bir maliyet kalemi haline gelmektedir. Avantajın geçerli olabilmesi için yapının riskli yapı olarak tescil edilmiş ve yıkım kararının kesinleşmiş olması zorunludur.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. Kira Yardımı ve Taşınma Desteğine Kimler Başvurabilir?</h3>
        <p>
          Kira yardımı ve taşınma desteği, 6306 sayılı Kanun kapsamında riskli yapı tespiti yaptırmış ve tahliye/yıkım sürecini başlatmış mülk sahipleri ile kiracılara açıktır. Yalnızca yapı tespiti yaptırmak yeterli değildir; sürecin resmi tescili ve başvurunun yasal süreler (tahliye veya yıkımdan itibaren 1 yıl) içinde yapılması zorunludur.
        </p>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-2">Mülk Sahiplerinin Dikkat Etmesi Gereken Koşullar Nelerdir?</h4>
        <p>
          Dönüşüm sürecine katılan mülk sahipleri bu desteklerden öncelikli olarak yararlanır. 4 Şubat 2026 Uygulama Yönetmeliği değişikliğiyle kentsel dönüşümde karar yeter sayısı, hisseleri oranında salt çoğunluğa (%50+1) düşürülmüştür. Kat maliklerinin birlikte hareket etmesi, devlet desteklerinden yararlanma sürecini önemli ölçüde hızlandırır. Kat malikleri kurulu kararının noter onaylı tutanağı, başvuru dosyasının temel belgeleri arasındadır.
        </p>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-2">Kiracıların Başvuru Hakları ve Sınırlamaları Nelerdir?</h4>
        <p>
          6306 sayılı Kanun kapsamında riskli yapı ilan edilip tahliye edilen binada fiilen oturan kiracılar tek seferlik taşınma desteği alır; mülk sahipleri ise riskli yapılarda 18 aya kadar aylık kira yardımından yararlanabilir. Kiracının başvurusu mülk sahibinin sürecini engellemez; ancak kiracının resmi kira sözleşmesine veya ikamet/fatura belgelerine sahip olması ve yapı tespitinin kesinleşmiş olması gerekir.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. %1 KDV Avantajı Nasıl Çalışır?</h3>
        <p>
          %1 KDV avantajı, 6306 sayılı Kanun kapsamında dönüştürülen riskli yapı alanlarında üretilen yeni konutlara uygulanan indirimli vergi oranıdır. Standart konut KDV oranıyla kıyaslandığında mülk sahibi açısından ciddi bir tasarruf sağlar.
        </p>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-2">%1 KDV Avantajını Hak Etmek İçin Hangi Koşullar Sağlanmalıdır?</h4>
        <p>
          Öncelikle binanın riskli yapı olarak tescil edilmesi ve yıkım/inşaat sürecinin mevzuata uygun ilerlemesi şarttır. Riskli yapıların bulunduğu yerlerde veya rezerv yapı alanlarında inşa edilen, net 150 m²&apos;den küçük konutların ilk tesliminde %1 KDV oranı geçerlidir. Ücret karşılığı konut yapım taahhüt hizmetlerinde ise mevcut inşaat alanının 1,5 katına kadar olan bölüm %1 KDV&apos;ye tabi tutulmaktadır. Her proje için ayrı değerlendirme yapılmalı; riskli yapı raporu, yıkım ruhsatı ve yeni inşaat ruhsatı gibi belgeler eksiksiz olmalıdır.
        </p>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-2">Kat Karşılığı Modelde %1 KDV Avantajının Önemi Nedir?</h4>
        <p>
          Kentsel dönüşüm projelerinde kat karşılığı inşaat sözleşmesi ile ücret karşılığı yapım taahhüt modeli arasındaki vergisel farklılıkların daha sözleşme aşamasında değerlendirilmesi gerekir. Bu durum, <Link href="/muteahhit" className="text-amber-700 font-semibold underline hover:text-amber-600">müteahhit tekliflerini değerlendirirken</Link> pazarlık gücünüzü artırır ve <Link href="/tools/maliyet" className="text-amber-700 font-semibold underline hover:text-amber-600">maliyet hesabını</Link> doğrudan etkiler. Sözleşmede KDV oranının açıkça yazılı olması ve ödeme planına doğru yansıtılması önemlidir.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Riskli Yapı Tespiti Olmadan Destek Alınabilir Mi?</h3>
        <p>
          Hayır. Riskli yapı tespiti, 2026 kentsel dönüşüm devlet desteklerinin tamamı için yasal ön koşuldur; tespit olmadan hiçbir destek başvurusu kabul edilmez. Bu adımı atlamak hem finansal destekleri hem de yasal güvenceleri kaybetmek anlamına gelir.
        </p>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-2">Riskli Yapı Tespiti Nasıl Yaptırılır ve Hangi Kurumlar Yetkilidir?</h4>
        <p>
          Riskli binaların tespiti, malikler veya kanuni temsilcileri tarafından, Çevre, Şehircilik ve İklim Değişikliği Bakanlığı&apos;nca lisans verilen kurum veya kuruluşlarca hazırlanan resmi rapor ile yapılır. Herhangi bir mühendislik bürosunun hazırladığı gayriresmi rapor, 6306 sayılı Kanun kapsamında &ldquo;riskli yapı&rdquo; statüsü kazandırmaz. Tespit, Türkiye Bina Deprem Yönetmeliği (TBDY 2018) kriterlerine göre gerçekleştirilen teknik bir süreçtir.
        </p>

        <h4 className="text-xl font-bold text-slate-900 mt-6 mb-2">Riskli Yapı Tespitinin Ardından Süreci Nasıl Yönetmelisiniz?</h4>
        <p>
          Riskli olarak tespit edilen binalar tapu müdürlüğüne bildirilir ve tapu kütüğüne işlenir. Tebliğden itibaren 15 günlük itiraz ve sonrasında başlayan tahliye/yıkım ve başvuru sürelerinin kaçırılmaması gerekir. Resmi yazılar ve bildirim belgeleri düzenli bir dosyada saklanmalıdır.
        </p>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">5. Devlet Desteklerinden Yararlanmak İçin Süreci Nasıl Yönetmelisiniz?</h3>
        <ol className="list-decimal pl-6 space-y-3">
          <li><strong>Ön danışmanlık ve analiz:</strong> Binanızın imar durumu, arsa payı dağılımı ve yapısal riskleri değerlendirilir; tapu, ruhsat ve imar belgeleri toplanır. <Link href="/on-analiz" className="text-amber-700 font-semibold underline hover:text-amber-600">KD Ankara&apos;nın ücretsiz ön analiz hizmeti</Link> bu aşamada size yol haritası sunar.</li>
          <li><strong>Riskli yapı tespiti:</strong> Bakanlık lisanslı yetkili kuruluş aracılığıyla resmi tespit yapılır ve sisteme tescil ettirilir.</li>
          <li><strong>Kat malikleri kararı ve yasal prosedür:</strong> 4 Şubat 2026 Uygulama Yönetmeliği değişikliğiyle karar yeter sayısı salt çoğunluğa (%50+1) inmiştir; toplantı kararının noter tasdiki başvuru dosyası için kritik önem taşır.</li>
          <li><strong>Desteklere resmi başvuru:</strong> Kira ve taşınma desteği başvuruları, yasal şartlar sağlandıktan sonra süre geçirilmeden ilgili müdürlük/sistem üzerinden yapılır.</li>
          <li><strong>Müteahhit seçimi ve sözleşme:</strong> %1 KDV avantajı, teminat mektubu ve teslim şartları sözleşmede hukuki olarak güvence altına alınır.</li>
        </ol>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">6. Sık Sorulan Sorular</h3>
        <div className="space-y-4">
          <p>
            <strong>Kira yardımı ile taşınma desteği arasındaki fark nedir?</strong> Mülk sahipleri riskli yapılarda 18 aya kadar aylık kira yardımı alır; kiracılara ve sınırlı ayni hak sahiplerine ise tek seferlik taşınma/destek ödemesi yapılır. Güncel tutarlar ve şartlar için Bakanlık duyuruları ve KD Ankara danışmanları üzerinden teyit alınmalıdır.
          </p>
          <p>
            <strong>Kiracılar kentsel dönüşüm devlet desteklerinden yararlanabilir mi?</strong> 6306 sayılı Kanun kapsamında riskli yapı ilan edilip tahliye edilen binada fiilen oturan kiracılar, şartları sağlamaları halinde tek seferlik taşınma desteğine başvurabilir.
          </p>
          <p>
            <strong>Riskli yapı tespiti ne kadar sürer?</strong> Başvuru, karot alımı, raporlama, Bakanlık onayı ve tapu şerhi/tebligat adımlarıyla birlikte toplam süreç ortalama 2–6 ay bandında değişebilir.
          </p>
          <p>
            <strong>%1 KDV avantajı her daire ve proje için geçerli midir?</strong> Net 150 m²&apos;den küçük konutların ilk tesliminde ve ücret karşılığı yapım işlerinde mevcut alanın 1,5 katına kadar olan bölümde yasal şartlar dahilinde %1 KDV uygulanır; her proje kendi statüsüne göre değerlendirilmelidir.
          </p>
          <p>
            <strong>Devlet desteği başvurusu için son tarih var mı ve süreleri nasıl takip edebilirim?</strong> Tahliye veya yıkım tescili sonrasında başlayan yasal başvuru süreleri (örneğin kira yardımında 1 yıl) kritik öneme sahiptir; süreler kaçırıldığında hak kaybı yaşanabilir.
          </p>
        </div>

        <div className="bg-amber-50 p-6 md:p-8 rounded-2xl border border-amber-200 mt-10">
          <h4 className="text-2xl font-extrabold text-amber-900 mb-3">Destek ve Süreç Haklarınızı Hata Yapmadan Yönetin</h4>
          <p className="text-amber-800 text-base">
            Ankara&apos;daki binanızın durumunu değerlendirmek ve kentsel dönüşüm devlet desteklerinden eksiksiz yararlanmak için KD Ankara danışmanlarıyla iletişime geçin veya ücretsiz ön analizimizden yararlanın.
          </p>
        </div>
      </div>
    )
  }
];