import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, CustomOrder, HardnessLevel, ProductCategory, AppUser } from '../types'

// Định nghĩa interface cho Auth
interface AuthSlice {
  user: AppUser | null
  setUser: (user: AppUser | null) => void
}

// ─── Cart Slice ───────────────────────────────────────────────────
interface CartSlice {
  items: CartItem[]
  customOrder: CustomOrder | null
  addItem: (item: CartItem) => void
  removeItem: (productId: string, size: string) => void
  updateQty: (productId: string, size: string, qty: number) => void
  setCustomOrder: (order: CustomOrder | null) => void
  clearCart: () => void
  total: () => number
  itemCount: () => number
}

// ─── UI Slice ─────────────────────────────────────────────────────
interface UISlice {
  cartOpen: boolean
  chatOpen: boolean
  searchOpen: boolean
  activeModal: string | null
  toasts: Toast[]
  setCartOpen: (v: boolean) => void
  setChatOpen: (v: boolean) => void
  setSearchOpen: (v: boolean) => void
  openModal: (id: string) => void
  closeModal: () => void
  addToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
}

export interface Toast {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
  duration?: number
}

// ─── Filter Slice ─────────────────────────────────────────────────
interface FilterSlice {
  category: ProductCategory | 'all'
  hardness: HardnessLevel | 'all'
  priceRange: [number, number]
  sortBy: 'popular' | 'price-asc' | 'price-desc' | 'newest'
  setCategory: (c: ProductCategory | 'all') => void
  setHardness: (h: HardnessLevel | 'all') => void
  setPriceRange: (r: [number, number]) => void
  setSortBy: (s: FilterSlice['sortBy']) => void
  resetFilters: () => void
}

// ─── Combined Store ───────────────────────────────────────────────
type Store = CartSlice & UISlice & FilterSlice & AuthSlice

const FILTER_DEFAULTS = {
  category: 'all' as const,
  hardness: 'all' as const,
  priceRange: [0, 50_000_000] as [number, number],
  sortBy: 'popular' as const,
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      // ── Cart ──────────────────────────────────────────────────
      items: [],
      customOrder: null,

      addItem: (item) =>
        set((s) => {
          const existing = s.items.find(
            (i) => i.productId === item.productId && i.size === item.size,
          )
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.productId === item.productId && i.size === item.size
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i,
              ),
            }
          }
          return { items: [...s.items, item] }
        }),

      removeItem: (productId, size) =>
        set((s) => ({
          items: s.items.filter(
            (i) => !(i.productId === productId && i.size === size),
          ),
        })),

      updateQty: (productId, size, qty) =>
        set((s) => ({
          items:
            qty <= 0
              ? s.items.filter(
                  (i) => !(i.productId === productId && i.size === size),
                )
              : s.items.map((i) =>
                  i.productId === productId && i.size === size
                    ? { ...i, quantity: qty }
                    : i,
                ),
        })),

      setCustomOrder: (order) => set({ customOrder: order }),
      clearCart: () => set({ items: [], customOrder: null }),
      total: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      itemCount: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),

      // ── UI ────────────────────────────────────────────────────
      cartOpen: false,
      chatOpen: false,
      searchOpen: false,
      activeModal: null,
      toasts: [],

      setCartOpen: (v) => set({ cartOpen: v }),
      setChatOpen: (v) => set({ chatOpen: v }),
      setSearchOpen: (v) => set({ searchOpen: v }),
      openModal: (id) => set({ activeModal: id }),
      closeModal: () => set({ activeModal: null }),

      addToast: (t) => {
        const id = Math.random().toString(36).slice(2)
        set((s) => ({ toasts: [...s.toasts, { ...t, id }] }))
        setTimeout(
          () => get().removeToast(id),
          t.duration ?? 3000,
        )
      },
      removeToast: (id) =>
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
      
      // ── Auth ──────────────────────────────────────────────────
      user: null,
      setUser: (user) => set({ user }),
      
      // ── Filter ────────────────────────────────────────────────
      ...FILTER_DEFAULTS,

      setCategory: (c) => set({ category: c }),
      setHardness: (h) => set({ hardness: h }),
      setPriceRange: (r) => set({ priceRange: r }),
      setSortBy: (s) => set({ sortBy: s }),
      resetFilters: () => set(FILTER_DEFAULTS),


    }),
    
    {
      name: 'vqd-store',
      // Chỉ persist cart, không persist UI state
      partialize: (s) => ({ items: s.items, customOrder: s.customOrder, user: s.user }),
    },
  ),
)
