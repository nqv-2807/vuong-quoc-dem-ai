import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// ── Điền config Firebase của bạn vào đây ───────────────────────
// Lấy từ Firebase Console → Project Settings → Your apps
const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
}

const app  = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db   = getFirestore(app)
export default app

// ── Admin UIDs — chỉ 2 identity được phép vào Admin Panel ───────
// Thay bằng UID thực từ Firebase Console
export const ADMIN_UIDS: string[] = [
  import.meta.env.VITE_ADMIN_UID_1 ?? '',
  import.meta.env.VITE_ADMIN_UID_2 ?? '',
]

export const isAdmin = (uid: string) => ADMIN_UIDS.includes(uid)
