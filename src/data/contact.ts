export const WHATSAPP_URL = 'https://wa.me/212688641759';

export function buildWhatsAppMessageUrl(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export function openWhatsAppUrl(url: string): void {
  if (typeof document === 'undefined') return;
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export const SUPPORT_EMAIL = 'supportibopalyerpro@gmail.com';
export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SUPPORT_EMAIL)}`;
export const FACEBOOK_NAME = 'IBO Player Pro';
export const FACEBOOK_URL = 'https://www.facebook.com/share/19zinYs4ST/?mibextid=wwXIfr';
export const YOUTUBE_NAME = 'IBO Player Pro';
export const YOUTUBE_URL = 'https://www.youtube.com/@iboplayerpro-n8j';
export const PINTEREST_NAME = 'IBO Player Pro';
export const PINTEREST_URL = 'https://www.pinterest.com/supportibopro/';
export const INSTAGRAM_NAME = 'IBO Player Pro';
export const INSTAGRAM_URL = 'https://www.instagram.com/official.iboplayerpro/';
export const TIKTOK_NAME = 'IBO Player Pro';
export const TIKTOK_URL = 'https://www.tiktok.com/@official.iboplayerpro';
