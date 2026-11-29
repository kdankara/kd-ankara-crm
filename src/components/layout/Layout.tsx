"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Menu, Phone, MessageCircle, MapPin, Facebook, Instagram, Linkedin, Mail, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { trackWhatsAppClick } from '@/lib/gtag';
import TrackedPhoneLink from '@/components/TrackedPhoneLink';


export default function Layout({ children }: { children: React.ReactNode }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-900">
            {/* Top Bar - Contact & Social */}
            <div className="bg-primary-900 text-white py-2 text-xs hidden md:block border-b border-primary-800">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2">
                            <Phone className="w-3 h-3 text-accent" />
                            0312 236 10 17
                        </span>
                        <span className="flex items-center gap-2">
                            <MapPin className="w-3 h-3 text-accent" />
                            Ankara, Türkiye
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="opacity-75">Takip Edin:</span>
                        <div className="flex gap-3">
                            <a href="https://www.instagram.com/kentsel_donusum_ankara/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-accent transition-colors"><Instagram className="w-3 h-3" /></a>
                            <a href="https://www.linkedin.com/in/g%C3%B6ktu%C4%9F-usta-2007993a8/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-accent transition-colors"><Linkedin className="w-3 h-3" /></a>
                            <a href="https://www.facebook.com/profile.php?id=61587153058423" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-accent transition-colors"><Facebook className="w-3 h-3" /></a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-20">
                        <Link href="/" className="flex items-center gap-2 xl:gap-3 shrink-0">
                            <Image
                                src="/logo.svg"
                                alt="KD Ankara Logo"
                                width={48}
                                height={48}
                                priority
                                className="h-10 xl:h-12 w-auto"
                            />
                            <div className="flex flex-col">
                                <span className="text-lg xl:text-xl font-bold text-primary-900 leading-none">KD Ankara</span>
                                <span className="text-[9px] xl:text-[10px] text-gray-500 font-medium tracking-wide">KENTSEL DÖNÜŞÜM DANIŞMANLIĞI</span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-2">
                            <Link href="/hakkimizda" className="text-[12px] 2xl:text-sm font-medium text-gray-700 hover:text-primary-900 hover:bg-gray-50 px-1.5 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Hakkımızda</Link>
                            <Link href="/hizmetler" className="text-[12px] 2xl:text-sm font-medium text-gray-700 hover:text-primary-900 hover:bg-gray-50 px-1.5 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Hizmetler</Link>
                            <Link href="/surec" className="text-[12px] 2xl:text-sm font-medium text-gray-700 hover:text-primary-900 hover:bg-gray-50 px-1.5 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Dönüşüm Süreci</Link>
                            <Link href="/arsa" className="text-[12px] 2xl:text-sm font-medium text-gray-700 hover:text-primary-900 hover:bg-gray-50 px-1.5 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Arsa Projeleri</Link>
                            <Link href="/tools" className="text-[12px] 2xl:text-sm font-medium text-gray-700 hover:text-primary-900 hover:bg-gray-50 px-1.5 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Hesaplama Merkezi</Link>
                            <Link href="/muteahhit" className="text-[12px] 2xl:text-sm font-medium text-gray-700 hover:text-primary-900 hover:bg-gray-50 px-1.5 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Müteahhitler</Link>
                            <Link href="/blog" className="text-[12px] 2xl:text-sm font-medium text-gray-700 hover:text-primary-900 hover:bg-gray-50 px-1.5 2xl:px-3 py-2 rounded-md transition-all whitespace-nowrap">Bilgi Bankası</Link>
                        </nav>

                        {/* Desktop CTA */}
                        <div className="hidden xl:flex items-center gap-1.5 2xl:gap-3 shrink-0">
                            <Link href="/iletisim">
                                <Button variant="ghost" className="text-gray-600 px-2 2xl:px-4 text-[13px] 2xl:text-sm whitespace-nowrap">İletişim</Button>
                            </Link>
                            <Link href="/on-analiz">
                                <Button className="bg-accent hover:bg-accent-600 text-white font-semibold shadow-lg shadow-accent/20 px-3 2xl:px-4 text-[13px] 2xl:text-sm whitespace-nowrap">
                                    <span className="hidden 2xl:inline">Ücretsiz&nbsp;</span>Ön Analiz
                                </Button>
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="xl:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Menüyü Aç/Kapat"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl p-4 xl:hidden flex flex-col gap-2 animate-in slide-in-from-top-2">
                        <Link href="/hakkimizda" className="p-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Hakkımızda</Link>
                        <Link href="/hizmetler" className="p-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Hizmetler</Link>
                        <Link href="/surec" className="p-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Dönüşüm Süreci</Link>
                        <Link href="/arsa" className="p-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Arsa Projeleri</Link>
                        <Link href="/tools" className="p-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Hesaplama Merkezi</Link>
                        <Link href="/muteahhit" className="p-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Müteahhitler</Link>
                        <Link href="/blog" className="p-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>Bilgi Bankası</Link>
                        <Link href="/iletisim" className="p-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>İletişim</Link>
                        <div className="h-px bg-gray-100 my-2" />
                        <TrackedPhoneLink className="w-full mt-2">
                            <Button className="w-full bg-accent hover:bg-accent-600 text-white justify-center">
                                <Phone className="w-4 h-4 mr-2" />
                                Bizi Arayın
                            </Button>
                        </TrackedPhoneLink>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-primary-950 text-white pt-16 pb-8 border-t border-primary-900">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-12 mb-12">
                        {/* Brand */}
                        <div className="col-span-1 md:col-span-1">
                            <div className="flex items-center gap-3 mb-6">
                                <Image
                                    src="/logo.svg"
                                    alt="KD Ankara Logo"
                                    width={48}
                                    height={48}
                                    className="h-12 w-auto"
                                />
                                <div className="flex flex-col">
                                    <span className="text-xl font-bold leading-none">KD Ankara</span>
                                    <span className="text-[10px] text-gray-400 font-medium tracking-wide">STRATEJİ MERKEZİ</span>
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                Ankara'nın kentsel dönüşüm sürecinde veriye dayalı, şeffaf ve güvenilir çözüm ortağı.
                            </p>
                            <div className="flex gap-4">
                                <a href="https://www.instagram.com/kentsel_donusum_ankara/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Instagram className="w-4 h-4" /></a>
                                <a href="https://www.linkedin.com/in/g%C3%B6ktu%C4%9F-usta-2007993a8/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Linkedin className="w-4 h-4" /></a>
                                <a href="https://www.facebook.com/profile.php?id=61587153058423" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Facebook className="w-4 h-4" /></a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="font-semibold text-lg mb-6">Hızlı Erişim</h4>
                            <ul className="space-y-3 text-sm text-gray-400">
                                <li><Link href="/hizmetler" className="hover:text-accent transition-colors">Hizmet Paketleri</Link></li>
                                <li><Link href="/surec" className="hover:text-accent transition-colors">Dönüşüm Süreci</Link></li>
                                <li><Link href="/arsa" className="hover:text-accent transition-colors">Arsa Karşılığı</Link></li>
                                <li><Link href="/on-analiz" className="hover:text-accent transition-colors">Ücretsiz Analiz</Link></li>
                                <li><Link href="/blog" className="hover:text-accent transition-colors">Bilgi Bankası</Link></li>
                            </ul>
                        </div>

                        {/* Legal */}
                        <div>
                            <h4 className="font-semibold text-lg mb-6">Kurumsal</h4>
                            <ul className="space-y-3 text-sm text-gray-400">
                                <li><Link href="/hakkimizda" className="hover:text-accent transition-colors">Hakkımızda</Link></li>
                                <li><Link href="/kvkk" className="hover:text-accent transition-colors">KVKK Aydınlatma</Link></li>
                                <li><Link href="/gizlilik" className="hover:text-accent transition-colors">Gizlilik Politikası</Link></li>
                                <li><Link href="/iletisim" className="hover:text-accent transition-colors">İletişim</Link></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="md:col-span-1 lg:col-span-1">
                            <h4 className="font-semibold text-lg mb-6">İletişim</h4>
                            <ul className="space-y-4 text-sm text-gray-400">
                                <li className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-accent shrink-0" />
                                    <span>Konutkent Mahallesi 2987. Sokak No:18<br />Çankaya, Ankara<br />Türkiye</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 text-accent shrink-0" />
                                    <span>0312 236 10 17</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 text-accent shrink-0" />
                                    <span>0532 401 84 06</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Mail className="w-5 h-5 text-accent shrink-0" />
                                    <a href="mailto:info@kdankara.com" className="hover:text-accent transition-colors">info@kdankara.com</a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-white/10 pt-8 flex flex-col items-center justify-center gap-4 text-xs text-gray-400 text-center">
                        <p>&copy; {new Date().getFullYear()} KD Ankara. Tüm hakları saklıdır.</p>
                        <p className="max-w-2xl text-white/50">Bu site, bilgilendirme amaçlıdır. Verilen oranlar ve hesaplamalar ön bilgi niteliğinde olup resmi bir taahhüt teşkil etmez.</p>
                    </div>
                </div>
            </footer>

            {/* Sticky Mobile CTA */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 lg:hidden z-50 flex gap-3 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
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
                    <Button className="w-full h-full bg-accent hover:bg-accent-600 text-white font-bold py-3">
                        <Phone className="w-5 h-5 mr-2" />
                        Bizi Arayın
                    </Button>
                </TrackedPhoneLink>
            </div>
        </div>
    );
}
