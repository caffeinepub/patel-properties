const HERO_IMAGE_KEY = "patel_hero_image";
const PRICE_PREFIX = "patel_price_";

export function getHeroImage(): string | null {
  try {
    return localStorage.getItem(HERO_IMAGE_KEY);
  } catch {
    return null;
  }
}

export function setHeroImage(dataUrl: string): void {
  try {
    localStorage.setItem(HERO_IMAGE_KEY, dataUrl);
  } catch {
    // ignore storage errors (quota exceeded, private mode, etc.)
  }
}

export function getPricePerMonth(unitId: string): string {
  try {
    return localStorage.getItem(`${PRICE_PREFIX}${unitId}`) ?? "";
  } catch {
    return "";
  }
}

export function setPricePerMonth(unitId: string, price: string): void {
  try {
    localStorage.setItem(`${PRICE_PREFIX}${unitId}`, price);
  } catch {
    // ignore storage errors
  }
}
