"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Menu, Phone, MessageCircle, MapPin, Facebook, Instagram, Linkedin, Mail, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { trackWhatsAppClick } from '@/lib/gtag';
import TrackedPhoneLink from '@/components/TrackedPhoneLink';

export default function Layout({ children }: { children: React.ReactNode }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen min-w-0 overflow-x-clip flex flex-col font-sans text-gray-900">
            {/* Top Bar - Kurumsal Koyu Lacivert İnce Şerit */}
            <div className="bg-[#071326] text-slate-300 py-2 text-xs hidden md:block border-b border-white/10">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2 text-slate-200">
                            <Phone className="w-3.5 h-3.5 text-accent-400" />
                            0312 236 10 17
                        </span>
                        <span className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-accent-400" />
                            Ankara, Türkiye
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-slate-400">Takip Edin:</span>
                        <div className="flex gap-3 text-slate-300">
                            <a href="https://www.instagram.com/kentsel_donusum_ankara/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-accent-400 transition-colors"><Instagram className="w-3.5 h-3.5" /></a>
                            <a href="https://www.linkedin.com/in/g%C3%B6ktu%C4%9F-usta-2007993a8/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-accent-400 transition-colors"><Linkedin className="w-3.5 h-3.5" /></a>
                            <a href="https://www.facebook.com/profile.php?id=61587153058423" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-accent-400 transition-colors"><Facebook className="w-3.5 h-3.5" /></a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Header - Hedef Görseldeki Derin Lacivert Mimari Menü */}
            <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0a1b36]/95 via-[#0f274c]/95 to-[#0a1b36]/95 backdrop-blur-md border-b border-slate-300/15 shadow-[0_10px_30px_rgba(4,12,28,0.4)]">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-20">
                        <Link href="/" className="flex items-center gap-3 shrink-0 group">
                            <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-white p-1 flex items-center justify-center shadow-md ring-2 ring-white/20 group-hover:ring-accent-400/50 transition-all">
                                <Image
                                    src="/logo.svg"
                                    alt="KD Ankara Logo"
                                    width={40}
                                    height={40}
                                    priority
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <div className="flex flex-col">
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-xl xl:text-2xl font-extrabold tracking-tight text-white leading-none">KD</span>
                                    <span className="text-sm xl:text-base font-medium tracking-[0.18em] text-slate-200 leading-none uppercase">ANKARA</span>
                                </div>
                                <span className="text-[9px] xl:text-[10px] text-slate-300/80 font-medium tracking-wider mt-1">
                                    KENTSEL DÖNÜŞÜM DANIŞMANLIĞI
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5">
                            <Link href="/hakkimizda" className="text-[12px] 2xl:text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 px-2 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Hakkımızda</Link>
                            <Link href="/hizmetler" className="text-[12px] 2xl:text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 px-2 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Hizmetler</Link>
                            <Link href="/surec" className="text-[12px] 2xl:text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 px-2 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Dönüşüm Süreci</Link>
                            <Link href="/arsa" className="text-[12px] 2xl:text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 px-2 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Arsa Projeleri</Link>
                            <Link href="/tools" className="text-[12px] 2xl:text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 px-2 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Hesaplama Merkezi</Link>
                            <Link href="/muteahhit" className="text-[12px] 2xl:text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 px-2 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Müteahhitler</Link>
                            <Link href="/blog" className="text-[12px] 2xl:text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 px-2 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Bilgi Bankası</Link>
                        </nav>

                        {/* Desktop CTA */}
                        <div className="hidden xl:flex items-center gap-2 2xl:gap-3 shrink-0">
                            <Link
                                href="/iletisim"
                                className="inline-flex items-center gap-2 rounded-md border border-slate-300/30 bg-white/5 hover:bg-white/15 hover:border-white/50 text-white px-3 2xl:px-4 h-10 text-[13px] 2xl:text-sm font-medium transition-all whitespace-nowrap"
                            >
                                <Phone className="w-3.5 h-3.5 text-accent-400" />
                                İletişim
                            </Link>
                            <Link href="/on-analiz">
                                <Button className="bg-gradient-to-b from-[#f97316] to-[#d9530f] hover:from-[#fb923c] hover:to-[#ea580c] text-white font-semibold shadow-lg shadow-orange-950/40 border border-orange-300/30 px-3.5 2xl:px-5 h-10 text-[13px] 2xl:text-sm whitespace-nowrap">
                                    <span className="hidden 2xl:inline">Ücretsiz&nbsp;</span>Ön Analiz
                                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                                </Button>
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="xl:hidden p-2 rounded-md text-slate-100 hover:bg-white/10 border border-white/15"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Menüyü Aç/Kapat"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="absolute top-full left-0 right-0 bg-[#0b1d3a] border-b border-white/15 shadow-2xl p-4 xl:hidden flex flex-col gap-1.5 animate-in slide-in-from-top-2">
                        <Link href="/hakkimizda" className="p-3 rounded-lg hover:bg-white/10 font-medium text-slate-100" onClick={() => setIsMobileMenuOpen(false)}>Hakkımızda</Link>
                        <Link href="/hizmetler" className="p-3 rounded-lg hover:bg-white/10 font-medium text-slate-100" onClick={() => setIsMobileMenuOpen(false)}>Hizmetler</Link>
                        <Link href="/surec" className="p-3 rounded-lg hover:bg-white/10 font-medium text-slate-100" onClick={() => setIsMobileMenuOpen(false)}>Dönüşüm Süreci</Link>
                        <Link href="/arsa" className="p-3 rounded-lg hover:bg-white/10 font-medium text-slate-100" onClick={() => setIsMobileMenuOpen(false)}>Arsa Projeleri</Link>
                        <Link href="/tools" className="p-3 rounded-lg hover:bg-white/10 font-medium text-slate-100" onClick={() => setIsMobileMenuOpen(false)}>Hesaplama Merkezi</Link>
                        <Link href="/muteahhit" className="p-3 rounded-lg hover:bg-white/10 font-medium text-slate-100" onClick={() => setIsMobileMenuOpen(false)}>Müteahhitler</Link>
                        <Link href="/blog" className="p-3 rounded-lg hover:bg-white/10 font-medium text-slate-100" onClick={() => setIsMobileMenuOpen(false)}>Bilgi Bankası</Link>
                        <Link href="/iletisim" className="p-3 rounded-lg hover:bg-white/10 font-medium text-slate-100" onClick={() => setIsMobileMenuOpen(false)}>İletişim</Link>
                        <div className="h-px bg-white/10 my-2" />
                        <Link href="/on-analiz" onClick={() => setIsMobileMenuOpen(false)}>
                            <Button className="w-full bg-gradient-to-b from-[#f97316] to-[#d9530f] text-white font-semibold justify-center">
                                Ücretsiz Ön Analiz
                            </Button>
                        </Link>
                        <TrackedPhoneLink className="w-full mt-1">
                            <Button variant="outline" className="w-full border-white/25 bg-white/5 text-white hover:bg-white/10 justify-center">
                                <Phone className="w-4 h-4 mr-2 text-accent-400" />
                                Bizi Arayın
                            </Button>
                        </TrackedPhoneLink>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="min-w-0 overflow-x-clip flex-grow">
                {children}
            </main>

            {/* Footer - Kurumsal Koyu Lacivert Katmanlı Yapı */}
            <footer className="bg-gradient-to-b from-[#0d2242] to-[#071326] text-white pt-16 pb-24 lg:pb-10 border-t border-slate-300/20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-12 mb-12">
                        {/* Brand */}
                        <div className="col-span-1 md:col-span-1">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-11 h-11 rounded-full bg-white p-1 flex items-center justify-center shadow-md ring-2 ring-white/15 shrink-0">
                                    <Image
                                        src="/logo.svg"
                                        alt="KD Ankara Logo"
                                        width={40}
                                        height={40}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <div className="flex items-baseline gap-1.5">
                                        <span className="text-xl font-extrabold leading-none">KD</span>
                                        <span className="text-sm font-medium tracking-[0.18em] text-slate-200 leading-none uppercase">ANKARA</span>
                                    </div>
                                    <span className="text-[10px] text-slate-400 font-medium tracking-wider mt-1">STRATEJİ MERKEZİ</span>
                                </div>
                            </div>
                            <p className="text-slate-300/80 text-sm leading-relaxed mb-6">
                                Ankara'nın kentsel dönüşüm sürecinde veriye dayalı, şeffaf ve güvenilir çözüm ortağı.
                            </p>
                            <div className="flex gap-3">
                                <a href="https://www.instagram.com/kentsel_donusum_ankara/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-md border border-white/15 bg-white/5 flex items-center justify-center hover:bg-accent hover:border-accent transition-colors"><Instagram className="w-4 h-4" /></a>
                                <a href="https://www.linkedin.com/in/g%C3%B6ktu%C4%9F-usta-2007993a8/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-md border border-white/15 bg-white/5 flex items-center justify-center hover:bg-accent hover:border-accent transition-colors"><Linkedin className="w-4 h-4" /></a>
                                <a href="https://www.facebook.com/profile.php?id=61587153058423" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-9 h-9 rounded-md border border-white/15 bg-white/5 flex items-center justify-center hover:bg-accent hover:border-accent transition-colors"><Facebook className="w-4 h-4" /></a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="font-semibold text-base tracking-wide text-white mb-6">Hızlı Erişim</h4>
                            <ul className="space-y-3 text-sm text-slate-300/80">
                                <li><Link href="/hizmetler" className="hover:text-accent-400 transition-colors">Hizmet Paketleri</Link></li>
                                <li><Link href="/surec" className="hover:text-accent-400 transition-colors">Dönüşüm Süreci</Link></li>
                                <li><Link href="/arsa" className="hover:text-accent-400 transition-colors">Arsa Karşılığı</Link></li>
                                <li><Link href="/on-analiz" className="hover:text-accent-400 transition-colors">Ücretsiz Analiz</Link></li>
                                <li><Link href="/blog" className="hover:text-accent-400 transition-colors">Bilgi Bankası</Link></li>
                            </ul>
                        </div>

                        {/* Legal */}
                        <div>
                            <h4 className="font-semibold text-base tracking-wide text-white mb-6">Kurumsal</h4>
                            <ul className="space-y-3 text-sm text-slate-300/80">
                                <li><Link href="/hakkimizda" className="hover:text-accent-400 transition-colors">Hakkımızda</Link></li>
                                <li><Link href="/kvkk" className="hover:text-accent-400 transition-colors">KVKK Aydınlatma</Link></li>
                                <li><Link href="/gizlilik" className="hover:text-accent-400 transition-colors">Gizlilik Politikası</Link></li>
                                <li><Link href="/iletisim" className="hover:text-accent-400 transition-colors">İletişim</Link></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="md:col-span-1 lg:col-span-1">
                            <h4 className="font-semibold text-base tracking-wide text-white mb-6">İletişim</h4>
                            <ul className="space-y-4 text-sm text-slate-300/80">
                                <li className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                                    <span>Konutkent Mahallesi 2987. Sokak No:18<br />Çankaya, Ankara<br />Türkiye</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 text-accent-400 shrink-0" />
                                    <span>0312 236 10 17</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 text-accent-400 shrink-0" />
                                    <span>0532 401 84 06</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Mail className="w-5 h-5 text-accent-400 shrink-0" />
                                    <a href="mailto:info@kdankara.com" className="hover:text-accent-400 transition-colors">info@kdankara.com</a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-white/15 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                        <p>&copy; {new Date().getFullYear()} KD Ankara. Tüm hakları saklıdır.</p>
                        <p className="max-w-xl text-slate-400/80 text-center md:text-right">
                            Bu site bilgilendirme amaçlıdır. Verilen oranlar ve hesaplamalar ön bilgi niteliğinde olup resmi bir taahhüt teşkil etmez.
                        </p>
                    </div>
                </div>
            </footer>

            {/* Sticky Mobile CTA */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#08152b] border-t border-white/15 p-3 lg:hidden z-50 flex gap-3 shadow-[0_-5px_20px_rgba(0,0,0,0.3)]">
                <a
                    href="https://wa.me/905324018406"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick()}
                    className="flex-1 bg-[#25D366] text-white rounded-lg flex items-center justify-center gap-2 font-semibold py-3"
                >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                </a>
                <TrackedPhoneLink className="flex-1">
                    <Button className="w-full h-full bg-gradient-to-b from-[#f97316] to-[#d9530f] text-white font-bold py-3">
                        <Phone className="w-5 h-5 mr-2" />
                        Bizi Arayın
                    </Button>
                </TrackedPhoneLink>
            </div>
        </div>
    );
}