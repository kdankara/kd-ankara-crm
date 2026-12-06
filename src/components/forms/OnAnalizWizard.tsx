"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Building2, MapPin, User, Phone, Send, CheckCircle, ShieldCheck, AlertCircle, Clock, Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import ankaraData from '@/data/ankara-locations.json';
import { submitToGoogleSheets } from '@/lib/googleSheets';
import { trackFormSubmission } from '@/lib/gtag';

const districts = Object.keys(ankaraData).sort((a, b) => a.localeCompare(b, 'tr'));

interface FormData {
    name: string;
    phone: string;
    district: string;
    neighborhood: string;
    adaParsel: string;
    requestType: string;
    kvkkConsent: boolean;
}

const initialData: FormData = {
    name: '',
    phone: '',
    district: '',
    neighborhood: '',
    adaParsel: '',
    requestType: 'Ücretsiz Ön Danışmanlık',
    kvkkConsent: true,
};

export default function OnAnalizWizard() {
    const [formData, setFormData] = useState<FormData>(initialData);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [submissionId, setSubmissionId] = useState('');

    const validateForm = () => {
        return (
            formData.name &&
            formData.phone &&
            formData.district &&
            formData.requestType &&
            formData.kvkkConsent
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) {
            toast.error('Lütfen tüm zorunlu alanları doldurun ve KVKK onayını işaretleyin');
            return;
        }

        setIsSubmitting(true);
        setErrorMessage('');

        try {
            const result = await submitToGoogleSheets({
                formType: 'on-analiz',
                name: formData.name,
                phone: formData.phone,
                email: '',
                district: formData.district,
                neighborhood: formData.neighborhood,
                adaParsel: formData.adaParsel || 'Belirtilmedi',
                requestType: formData.requestType,
                timestamp: new Date().toISOString(),
            });

            if (result.success) {
                trackFormSubmission(`Ön Analiz Formu - ${formData.district}`);

                setIsSubmitted(true);
                setSubmissionId(result.submissionId || '');
                toast.success('Talebiniz başarıyla alındı!');
                setFormData(initialData);
            } else {
                setErrorMessage(getErrorMessage(result.code));
                toast.error(getErrorMessage(result.code));
                console.error('Form submission error:', result);
            }
        } catch (error) {
            const errorMsg = 'Bir hata oluştu. Lütfen tekrar deneyin.';
            setErrorMessage(errorMsg);
            toast.error(errorMsg);
            console.error('Unexpected error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const getErrorMessage = (code?: string): string => {
        switch (code) {
            case 'NETWORK_ERROR':
                return 'İnternet bağlantınızı kontrol edip tekrar deneyin.';
            case 'CONFIG_ERROR':
                return 'Sunucu yapılandırması hatası. Lütfen daha sonra deneyin.';
            case 'AUTH_ERROR':
                return 'Yetkilendirme hatası. Lütfen destek ekibine başvurun.';
            case 'SHEET_NOT_FOUND':
                return 'Veri tabanı hatası. Lütfen destek ekibine başvurun.';
            case 'INVALID_RESPONSE':
                return 'Sunucudan geçersiz yanıt alındı. Lütfen tekrar deneyin.';
            default:
                return 'Bir hata oluştu. Lütfen tekrar deneyin.';
        }
    };

    // Google ve Yapay Zekalar için "Service" Şeması
    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Ankara Kentsel Dönüşüm Ücretsiz Ön Analiz Hizmeti",
        "provider": {
            "@type": "HomeAndConstructionBusiness",
            "name": "KD Ankara - Kentsel Dönüşüm Danışmanlığı",
            "url": "https://kdankara.com"
        },
        "areaServed": {
            "@type": "City",
            "name": "Ankara"
        },
        "description": "Ankara'daki binalar için bağımsız imar durumu, emsal ve risk ön değerlendirme analizi."
    };

    if (isSubmitted) {
        return (
            <Card className="w-full bg-white shadow-2xl min-h-[480px] flex items-center justify-center rounded-lg border border-slate-200 border-t-4 border-t-[#f97316]">
                <CardContent className="text-center p-8">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                            <CheckCircle className="w-10 h-10 text-green-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-[#0d2242] mb-3">Talebiniz Başarıyla Alındı</h3>
                        <p className="text-slate-600 mb-4 max-w-sm mx-auto leading-relaxed">
                            KD Ankara bağımsız uzman ekibimiz, binanızın imar ve emsal potansiyelini inceleyerek <strong>24 saat içinde</strong> sizinle iletişime geçecektir.
                        </p>
                        {submissionId && (
                            <p className="text-xs text-slate-500 mt-6 font-mono bg-slate-50 p-3 rounded border border-slate-200">
                                Başvuru Takip No: {submissionId}
                            </p>
                        )}
                    </motion.div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full bg-white text-gray-900 rounded-lg shadow-[0_20px_50px_rgba(4,12,28,0.4)] border border-slate-200/90 border-t-4 border-t-[#f97316] overflow-hidden flex flex-col h-full">
            {/* YAPAY ZEKA ŞEMASI */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />

            <CardHeader className="bg-gradient-to-r from-[#0a1b36] to-[#132c54] text-white p-5 shrink-0 border-b border-white/10">
                <div className="flex items-center justify-between gap-2 mb-1">
                    <CardTitle className="flex items-center gap-2 text-base sm:text-lg font-bold text-white">
                        <Building2 className="w-5 h-5 text-[#fb923c] shrink-0" />
                        Ücretsiz Ön Danışmanlık ve Analiz
                    </CardTitle>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white/10 text-slate-100 border border-white/20 px-2.5 py-0.5 rounded-md shrink-0">
                        <ShieldCheck className="w-3 h-3 text-[#fb923c]" /> Bağımsız Hizmet
                    </span>
                </div>
                <p className="text-xs text-slate-300">
                    KD Ankara müteahhit değildir; sadece mülk sahiplerinin hakkını korur.
                </p>
            </CardHeader>

            <CardContent className="p-6 overflow-y-auto grow">
                {/* Kurumsal Bilgilendirme Kutusu */}
                <div className="mb-5 p-3.5 bg-[#f4f7fb] border border-slate-200 rounded-md flex items-center gap-3 text-xs text-[#0d2242] font-medium">
                    <Clock className="w-4 h-4 text-[#ea580c] shrink-0" />
                    <span>Formu doldurun, uzman ekibimiz binanızın dönüşüm potansiyelini <strong>24 saat içinde ücretsiz</strong> analiz etsin.</span>
                </div>

                {/* Error Message */}
                {errorMessage && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
                        <div>
                            <h3 className="font-semibold text-red-900">Hata</h3>
                            <p className="text-sm text-red-700">{errorMessage}</p>
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="fullname" className="text-xs font-bold text-[#0d2242]">Ad Soyad <span className="text-[#ea580c]">*</span></Label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                id="fullname"
                                placeholder="Adınız Soyadınız"
                                className="pl-10 h-11 text-sm border-slate-300"
                                value={formData.name || ''}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                disabled={isSubmitting}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="phone" className="text-xs font-bold text-[#0d2242]">Telefon Numaranız <span className="text-[#ea580c]">*</span></Label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                id="phone"
                                type="tel"
                                inputMode="tel"
                                placeholder="05XX XXX XX XX"
                                className="pl-10 h-11 text-sm border-slate-300"
                                value={formData.phone || ''}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                disabled={isSubmitting}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label htmlFor="district" className="text-xs font-bold text-[#0d2242]">İlçe <span className="text-[#ea580c]">*</span></Label>
                            <Select
                                value={formData.district || ''}
                                onValueChange={(value) => setFormData({ ...formData, district: value, neighborhood: '' })}
                                disabled={isSubmitting}
                            >
                                <SelectTrigger aria-label="İlçe Seç" className="h-11 text-sm border-slate-300">
                                    <SelectValue placeholder="İlçe Seç" />
                                </SelectTrigger>
                                <SelectContent className="max-h-[200px]">
                                    {districts.map((d) => (
                                        <SelectItem key={d} value={d}>{d}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="neighborhood" className="text-xs font-bold text-[#0d2242]">Mahalle <span className="text-[#ea580c]">*</span></Label>
                            <Select
                                value={formData.neighborhood || ''}
                                onValueChange={(value) => setFormData({ ...formData, neighborhood: value })}
                                disabled={!formData.district || isSubmitting}
                            >
                                <SelectTrigger aria-label="Mahalle Seç" className="h-11 text-sm border-slate-300">
                                    <SelectValue placeholder="Mahalle Seç" />
                                </SelectTrigger>
                                <SelectContent className="max-h-[200px]">
                                    {formData.district && (ankaraData as Record<string, string[]>)[formData.district]?.map((m) => (
                                        <SelectItem key={m} value={m}>{m}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="adaParsel" className="text-xs font-bold text-[#0d2242]">Ada / Parsel Bilgisi (Opsiyonel)</Label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                id="adaParsel"
                                placeholder="Örn: 101/5 (Biliyorsanız daha hızlı analiz yapılır)"
                                className="pl-10 h-11 text-sm border-slate-300"
                                value={formData.adaParsel || ''}
                                onChange={(e) => setFormData({ ...formData, adaParsel: e.target.value })}
                                disabled={isSubmitting}
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Label className="text-xs font-bold text-[#0d2242]">Talep Türü <span className="text-[#ea580c]">*</span></Label>
                        <Select
                            value={formData.requestType || ''}
                            onValueChange={(value) => setFormData({ ...formData, requestType: value })}
                            disabled={isSubmitting}
                        >
                            <SelectTrigger aria-label="Talep Türü Seçin" className="h-11 text-sm border-slate-300">
                                <SelectValue placeholder="Talebinizi Seçin" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Ücretsiz Ön Danışmanlık">Ücretsiz Ön Danışmanlık ve İmar Analizi</SelectItem>
                                <SelectItem value="Riskli Yapı Analizi">Riskli Yapı Tespiti Rehberliği</SelectItem>
                                <SelectItem value="Teklif Değerlendirme">Müteahhit Teklif Değerlendirmesi</SelectItem>
                                <SelectItem value="Genel Bilgi Talebi">Genel Bilgi Talebi</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* KVKK Onay Kutusu */}
                    <div className="flex items-start gap-2 pt-2">
                        <input
                            type="checkbox"
                            id="kvkk"
                            checked={formData.kvkkConsent}
                            onChange={(e) => setFormData({ ...formData, kvkkConsent: e.target.checked })}
                            className="mt-1 w-4 h-4 accent-[#ea580c] rounded cursor-pointer"
                        />
                        <label htmlFor="kvkk" className="text-[11px] text-slate-600 leading-tight cursor-pointer">
                            Bilgilerimin KVKK kapsamında yalnızca ücretsiz ön analiz ve tarafıma geri dönüş sağlanması amacıyla işlenmesini onaylıyorum.
                        </label>
                    </div>

                    <Button
                        type="submit"
                        disabled={isSubmitting || !validateForm()}
                        className="w-full h-12 bg-gradient-to-b from-[#f97316] to-[#d9530f] hover:from-[#fb923c] hover:to-[#ea580c] text-white font-bold text-base rounded-md border border-orange-300/30 shadow-lg mt-3 transition-all cursor-pointer"
                    >
                        {isSubmitting ? (
                            <span className="animate-pulse">Analiz Talebiniz Alınıyor...</span>
                        ) : (
                            <>
                                Ücretsiz Analiz Raporumu Hazırla
                                <Send className="w-4 h-4 ml-2" />
                            </>
                        )}
                    </Button>

                    <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-slate-500">
                        <Lock className="w-3.5 h-3.5 text-slate-400" />
                        <span>Bilgileriniz %100 gizli tutulur, 3. şahıslarla paylaşılmaz.</span>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}