// ─── Product ─────────────────────────────────────────────────────
export type ProductCategory = 'nem' | 'toper' | 'chan-ga' | 'phu-kien'
export type HardnessLevel   = 'mem' | 'vua' | 'cung-vua' | 'cung'
export type SleepPosition   = 'nam-nghieng' | 'nam-ngua' | 'nam-sap'
export type MaterialType    = 'latex' | 'memory-foam' | 'foam' | 'lo-xo'

export interface Product {
  id: string
  slug: string
  name: string
  description: string
  category: ProductCategory
  images: string[]
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  badge?: 'ban-chay' | 'moi' | 'sale'
  hardness?: HardnessLevel[]
  sizes: string[]
  material: MaterialType
  specs: Record<string, string>
  inStock: boolean
}

// ─── Cart ─────────────────────────────────────────────────────────
export interface CartItem {
  productId: string
  name: string
  price: number
  quantity: number
  size: string
  hardness?: HardnessLevel
  image?: string
  isCustom?: boolean
}

// ─── Custom Order ─────────────────────────────────────────────────
export interface CustomOrder {
  productType: 'nem' | 'toper' | 'chan-ga'
  width: number
  length: number
  thickness: number
  hardness: HardnessLevel
  material: MaterialType
  estimatedPrice: number
}

// ─── User / Auth ──────────────────────────────────────────────────
export interface AppUser {
  uid: string
  displayName: string | null
  email: string | null
  phoneNumber: string | null
  photoURL: string | null
  tier: 'standard' | 'gold' | 'admin'
}

// ─── Order ────────────────────────────────────────────────────────
export type OrderStatus = 'cho-xuong' | 'dang-may' | 'dang-giao' | 'hoan-thanh' | 'da-huy'

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  status: OrderStatus
  createdAt: Date
  address: string
  note?: string
}

// ─── Review ───────────────────────────────────────────────────────
export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  content: string
  createdAt: Date
  verified: boolean
}

// ─── Chat ─────────────────────────────────────────────────────────
export interface ChatMessage {
  role: 'user' | 'model'
  content: string
  timestamp: Date
  productRecs?: Pick<Product, 'id' | 'name' | 'price' | 'images'>[]
}
