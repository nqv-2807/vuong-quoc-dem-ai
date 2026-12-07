import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth'
import { auth, isAdmin } from '../../lib/firebase'
import { useStore } from '../../store/useStore'
import { Button } from '../../components/ui/Button'

export function LoginPage() {
  const navigate = useNavigate()
  const { user, setUser, addToast } = useStore()
  
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  // Nếu đã đăng nhập rồi thì không cho vào trang này nữa
  if (user) {
    return <Navigate to={user.tier === 'admin' ? '/admin' : '/'} replace />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) return addToast({ type: 'error', message: 'Vui lòng nhập đủ thông tin' })
    
    setLoading(true)
    try {
      let userCredential;
      if (isLogin) {
        // Gọi Firebase Đăng nhập
        userCredential = await signInWithEmailAndPassword(auth, email, password)
        addToast({ type: 'success', message: 'Đăng nhập thành công!' })
      } else {
        // Gọi Firebase Đăng ký
        userCredential = await createUserWithEmailAndPassword(auth, email, password)
        addToast({ type: 'success', message: 'Đăng ký tài khoản thành công!' })
      }

      const firebaseUser = userCredential.user
      const isUserAdmin = isAdmin(firebaseUser.uid)

      // Lưu vào Zustand Store
      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName,
        phoneNumber: firebaseUser.phoneNumber,
        photoURL: firebaseUser.photoURL,
        tier: isUserAdmin ? 'admin' : 'standard',
      })

      // Điều hướng: Admin về Dashboard, Khách về Trang chủ
      navigate(isUserAdmin ? '/admin' : '/')
      
    } catch (error: any) {
      console.error(error)
      addToast({ type: 'error', message: 'Lỗi: ' + error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="card p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-medium text-brand-900 mb-2">
            {isLogin ? 'Chào mừng trở lại' : 'Tạo tài khoản mới'}
          </h1>
          <p className="text-sm text-brand-500">
            {isLogin ? 'Đăng nhập để quản lý đơn hàng' : 'Đăng ký để nhận ưu đãi từ xưởng'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-brand-700 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-brand-200 rounded-lg px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
              placeholder="hello@vuongquocdem.vn"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-brand-700 mb-1.5">Mật khẩu</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-brand-200 rounded-lg px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          <Button type="submit" loading={loading} className="w-full mt-2">
            {isLogin ? 'Đăng nhập' : 'Đăng ký'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-brand-500">
          {isLogin ? 'Chưa có tài khoản? ' : 'Đã có tài khoản? '}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-brand-900 font-medium hover:underline"
          >
            {isLogin ? 'Đăng ký ngay' : 'Đăng nhập'}
          </button>
        </div>
      </div>
    </div>
  )
}