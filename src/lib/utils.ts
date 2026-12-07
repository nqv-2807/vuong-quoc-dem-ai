import { clsx, type ClassValue } from 'clsx'

// ── Class name helper ─────────────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

// ── Price formatter (VNĐ) ─────────────────────────────────────────
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(price)
}

// ── Discount percent ──────────────────────────────────────────────
export function discountPercent(original: number, sale: number): number {
  return Math.round(((original - sale) / original) * 100)
}

// ── Image to base64 (cho Gemini Vision) ──────────────────────────
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload  = () => resolve((reader.result as string).split(',')[1])
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// ── Truncate text ─────────────────────────────────────────────────
export function truncate(text: string, max = 80): string {
  return text.length > max ? text.slice(0, max) + '…' : text
}

// ── Order status label ────────────────────────────────────────────
export const ORDER_STATUS_LABELS: Record<string, string> = {
  'cho-xuong':  'Chờ xưởng',
  'dang-may':   'Đang may',
  'dang-giao':  'Đang giao',
  'hoan-thanh': 'Hoàn thành',
  'da-huy':     'Đã hủy',
}

export const ORDER_STATUS_COLORS: Record<string, string> = {
  'cho-xuong':  'bg-amber-50  text-amber-700',
  'dang-may':   'bg-blue-50   text-blue-700',
  'dang-giao':  'bg-brand-50  text-brand-600',
  'hoan-thanh': 'bg-green-50  text-green-700',
  'da-huy':     'bg-red-50    text-red-700',
}

// ── Hardness label ────────────────────────────────────────────────
export const HARDNESS_LABELS: Record<string, string> = {
  mem:       'Mềm',
  vua:       'Vừa phải',
  'cung-vua':'Cứng vừa',
  cung:      'Cứng',
}

export const HARDNESS_DESC: Record<string, string> = {
  mem:       'Phù hợp nằm nghiêng',
  vua:       'Phù hợp nằm ngửa',
  'cung-vua':'Tốt cho người đau lưng',
  cung:      'Hỗ trợ cột sống tối đa',
}
