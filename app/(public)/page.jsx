import { supabase } from '@/lib/supabase'
import Carousel from '@/components/Carousel'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

const BRANDS = ['BMW', 'Mercedes', 'Infiniti', 'Lamborghini', 'Ford', 'Chevrolet', 'Toyota']

export default async function Home() {
  const [{ data: featured }, { data: reviews }, { data: marqueeRows }] = await Promise.all([
    supabase.from('featured_cars').select('*'),
    supabase.from('review').select('*').order('created_at', { ascending: false }).limit(6),
    supabase.from('marquee').select('ticker').order('id', { ascending: false }).limit(1),
  ])

  const ticker = marqueeRows?.[0]?.ticker ?? 'Welcome to CarFest Auto Garage — Where Performance Meets Passion!'

  return (
    <>
      {/* Ticker */}
      <div className="bg-zinc-800 text-yellow-300 text-sm py-1.5 overflow-hidden">
        <div className="ticker-animate whitespace-nowrap">{ticker}</div>
      </div>

      {/* Hero Carousel */}
      <Carousel />

      {/* Featured Cars */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold text-center mb-10">Featured Cars</h2>
        {featured?.length ? featured.map(car => (
          <div key={car.id} className="flex flex-col md:flex-row gap-6 mb-12 bg-white shadow-md rounded-xl overflow-hidden border">
            <img src={car.image} alt={car.name} className="w-full md:w-1/2 h-64 object-cover" />
            <div className="p-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Price</p>
              <p className="text-3xl font-bold text-red-600 mb-3">${Number(car.price).toLocaleString()}</p>
              <h3 className="text-2xl font-semibold mb-2">{car.name}</h3>
              <p className="text-gray-600 text-sm space-y-1">
                <span className="block"><b>Model:</b> {car.model}</span>
                <span className="block"><b>Mileage:</b> {car.mileage}</span>
                <span className="block"><b>Engine:</b> {car.engine}</span>
                <span className="block"><b>Transmission:</b> {car.transmission}</span>
              </p>
              <Link href="/order" className="mt-5 self-start bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded font-semibold transition">
                Buy Now
              </Link>
            </div>
          </div>
        )) : <p className="text-center text-gray-500">No featured cars at the moment.</p>}
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Why Choose CarFest?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🚗', title: 'Largest Dealership', desc: 'Discover automotive excellence with our expansive showroom and vast vehicle selection.' },
              { icon: '🔧', title: 'Unlimited Repair Warranty', desc: 'Drive worry-free with our exclusive unlimited repair coverage on every purchased vehicle.' },
              { icon: '🛡️', title: 'Insurance Support', desc: 'Our team assists you in finding the best insurance coverage at the most competitive rates.' },
            ].map(f => (
              <div key={f.title} className="bg-white rounded-xl p-7 shadow-sm border">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      {reviews?.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold text-center mb-10">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map(r => (
              <div key={r.id} className="bg-white border rounded-xl p-6 shadow-sm">
                <p className="text-gray-600 italic mb-4">&ldquo;{r.review}&rdquo;</p>
                <p className="font-semibold text-sm">{r.name}</p>
                <p className="text-xs text-gray-400">{r.email}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Brand Logos */}
      <div className="border-t py-8 bg-white">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap justify-center gap-6">
          {BRANDS.map(b => (
            <span key={b} className="text-gray-400 font-bold text-sm tracking-widest uppercase">{b}</span>
          ))}
        </div>
      </div>
    </>
  )
}
