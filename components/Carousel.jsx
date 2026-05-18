'use client'
import { useState, useEffect } from 'react'

const slides = [
  { img: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1400&q=80', caption: 'Where Performance Meets Passion' },
  { img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=80', caption: 'Certified Pre-Owned Vehicles' },
  { img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1400&q=80', caption: 'Unbeatable Deals Every Day' },
]

export default function Carousel() {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % slides.length), 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="relative h-[420px] md:h-[560px] overflow-hidden bg-zinc-900">
      {slides.map((s, i) => (
        <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === idx ? 'opacity-100' : 'opacity-0'}`}>
          <img src={s.img} alt={s.caption} className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
            <h1 className="text-3xl md:text-5xl font-bold drop-shadow">&ldquo;{s.caption}&rdquo;</h1>
            <p className="mt-3 text-lg text-gray-200">Get the best deals on certified pre-owned vehicles</p>
            <a href="/cars" className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded font-semibold transition">
              Browse Cars
            </a>
          </div>
        </div>
      ))}
      {/* Dots */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)}
            className={`w-2.5 h-2.5 rounded-full transition ${i === idx ? 'bg-white' : 'bg-white/40'}`} />
        ))}
      </div>
    </div>
  )
}
