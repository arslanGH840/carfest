import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { supabase } from '@/lib/supabase'
import { signToken } from '@/lib/auth'
import bcrypt from 'bcryptjs'

async function loginAction(formData) {
  'use server'
  const username = formData.get('username')
  const password = formData.get('password')

  const { data: admin } = await supabase
    .from('admin')
    .select('*')
    .eq('username', username)
    .single()

  if (!admin || !(await bcrypt.compare(password, admin.password))) {
    redirect('/admin/login?error=1')
  }

  const token = await signToken({ id: admin.id, username: admin.username })
  cookies().set('session', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', maxAge: 86400, path: '/' })
  redirect('/admin/dashboard')
}

export default function AdminLogin({ searchParams }) {
  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center px-4">
      <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-8 w-full max-w-sm">
        <h1 className="text-white text-2xl font-bold mb-6 text-center">🚗 CarFest Admin</h1>
        {searchParams.error && (
          <p className="bg-red-500/20 text-red-300 border border-red-500/30 rounded px-3 py-2 text-sm mb-4">
            Invalid username or password.
          </p>
        )}
        <form action={loginAction} className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm block mb-1">Username</label>
            <input name="username" required className="w-full bg-white/10 border border-white/20 text-white rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" />
          </div>
          <div>
            <label className="text-gray-300 text-sm block mb-1">Password</label>
            <input name="password" type="password" required className="w-full bg-white/10 border border-white/20 text-white rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" />
          </div>
          <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded font-semibold transition">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}
