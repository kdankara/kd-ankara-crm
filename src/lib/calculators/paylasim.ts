// Paylaşım (Revenue Sharing) Calculator Utilities

import type { PaylasimInputs, PaylasimResults } from '@/types/calculator';

function toFiniteNumber(value: unknown, fallback = 0): number {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
}

function finiteProduct(...values: number[]): number {
    const product = values.reduce((result, value) => result * value, 1);
    return Number.isFinite(product) ? product : 0;
}

function finiteSum(...values: number[]): number {
    const sum = values.reduce((result, value) => result + value, 0);
    return Number.isFinite(sum) ? sum : 0;
}

/**
 * Calculate revenue sharing between owner and contractor
 */
export function calculatePaylasim(
    inputs: PaylasimInputs,
    malikPayOrani: number = 40 // Default 40% for owner
): PaylasimResults {
    const toplamDaireAdedi = toFiniteNumber(inputs.toplamDaireAdedi);
    const ortalamaDaireM2 = toFiniteNumber(inputs.ortalamaDaireM2);
    const m2Fiyat = toFiniteNumber(inputs.m2Fiyat);
    const arsaDegeri = toFiniteNumber(inputs.arsaDegeri);
    const yikim = toFiniteNumber(inputs.yikim);
    const geciciKonut = toFiniteNumber(inputs.geciciKonut);
    const diger = toFiniteNumber(inputs.diger);
    const safeMalikPayOrani = Math.min(100, Math.max(0, toFiniteNumber(malikPayOrani, 40)));
    const safeInputs: PaylasimInputs = {
        toplamDaireAdedi,
        ortalamaDaireM2,
        m2Fiyat,
        arsaDegeri,
        yikim,
        geciciKonut,
        diger,
    };

    // Total revenue
    const toplamHasilat = finiteProduct(toplamDaireAdedi, ortalamaDaireM2, m2Fiyat);

    // Total additional costs
    const toplamMaliyetler = finiteSum(arsaDegeri, yikim, geciciKonut, diger);

    const muteahhitPayOrani = 100 - safeMalikPayOrani;

    // Calculate unit distribution
    const malikDaireAdedi = Math.floor(finiteProduct(toplamDaireAdedi, safeMalikPayOrani / 100));
    const muteahhitDaireAdedi = toFiniteNumber(toplamDaireAdedi - malikDaireAdedi);

    // Calculate monetary values
    const malikPayDegeri = finiteProduct(malikDaireAdedi, ortalamaDaireM2, m2Fiyat);
    const muteahhitPayDegeri = finiteProduct(muteahhitDaireAdedi, ortalamaDaireM2, m2Fiyat);

    // Calculate if owner needs cash support
    // If additional costs exceed owner's share value, they need to pay the difference
    const malikNakitDestegi = Math.max(0, finiteSum(toplamMaliyetler, -malikPayDegeri));

    return {
        formType: 'paylasim',
        timestamp: new Date().toISOString(),
        toplamHasilat,
        toplamMaliyetler,
        malikPayOrani: safeMalikPayOrani,
        muteahhitPayOrani,
        malikDaireAdedi,
        muteahhitDaireAdedi,
        malikPayDegeri,
        muteahhitPayDegeri,
        malikNakitDestegi,
        inputs: safeInputs,
    };
}

/**
 * Validate Paylaşım calculator inputs
 */
export function validatePaylasimInputs(inputs: PaylasimInputs): string[] {
    const errors: string[] = [];

    const toplamDaireAdedi = Number(inputs.toplamDaireAdedi);
    const ortalamaDaireM2 = Number(inputs.ortalamaDaireM2);
    const m2Fiyat = Number(inputs.m2Fiyat);

    if (!Number.isFinite(toplamDaireAdedi) || toplamDaireAdedi <= 0) {
        errors.push('Lütfen geçerli bir daire adedi girin.');
    }

    if (!Number.isFinite(ortalamaDaireM2) || ortalamaDaireM2 <= 0) {
        errors.push('Lütfen geçerli bir ortalama daire m² girin.');
    }

    if (!Number.isFinite(m2Fiyat) || m2Fiyat <= 0) {
        errors.push('Lütfen geçerli bir m² satış fiyatı girin.');
    }

    return errors;
}
