'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)

  return (
    <nav className="bg-zinc-900 text-white sticky top-0 z-50 shadow">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        <Link href="/" className="font-bold text-xl tracking-tight flex items-center gap-2">
          🚗 CarFest
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-red-400 transition">Home</Link>
          <Link href="/cars" className="hover:text-red-400 transition">Cars</Link>
          <div className="relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
            <button className="hover:text-red-400 transition">More ▾</button>
            {moreOpen && (
              <div className="absolute top-full right-0 bg-white text-gray-800 shadow-lg rounded w-44 py-1 z-50">
                <Link href="/contact" className="block px-4 py-2 hover:bg-gray-100">Contact Us</Link>
                <Link href="/about" className="block px-4 py-2 hover:bg-gray-100">About Us</Link>
                <Link href="/review" className="block px-4 py-2 hover:bg-gray-100">Review</Link>
                <hr className="my-1" />
                <Link href="/admin/login" className="block px-4 py-2 hover:bg-gray-100">Admin Login</Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          <span className="block w-5 h-0.5 bg-white mb-1"></span>
          <span className="block w-5 h-0.5 bg-white mb-1"></span>
          <span className="block w-5 h-0.5 bg-white"></span>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-zinc-800 px-4 pb-4 flex flex-col gap-3 text-sm">
          <Link href="/" onClick={() => setOpen(false)} className="py-2 hover:text-red-400">Home</Link>
          <Link href="/cars" onClick={() => setOpen(false)} className="py-2 hover:text-red-400">Cars</Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="py-2 hover:text-red-400">Contact Us</Link>
          <Link href="/about" onClick={() => setOpen(false)} className="py-2 hover:text-red-400">About Us</Link>
          <Link href="/review" onClick={() => setOpen(false)} className="py-2 hover:text-red-400">Review</Link>
          <Link href="/admin/login" onClick={() => setOpen(false)} className="py-2 hover:text-red-400">Admin Login</Link>
        </div>
      )}
    </nav>
  )
}
