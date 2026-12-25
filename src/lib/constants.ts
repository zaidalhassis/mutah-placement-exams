export const CREATOR_NAME = 'Zaid Alhassis';
export const CREATOR_PHONE = '0795703485';
export const CREATOR_WHATSAPP_URL = 'https://wa.me/962795703485';

export function formatArabicTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
