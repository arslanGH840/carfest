import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function CarsPage() {
  const { data: cars } = await supabase.from('cars').select('*')

  return (
    <div>
      <div className="bg-zinc-900 text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Our Cars</h1>
        <p className="text-gray-300 mt-2">Trusted Cars, Unbeatable Value</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {cars?.length ? cars.map(car => (
          <div key={car.id} className="bg-white rounded-xl border shadow-sm overflow-hidden hover:shadow-md transition">
            <img src={car.image} alt={car.name} className="w-full h-48 object-cover" />
            <div className="p-5">
              <h2 className="text-xl font-bold mb-1">{car.name}</h2>
              <p className="text-sm text-gray-500 mb-1">{car.model} · {car.mileage} mi · {car.engine} · {car.transmission}</p>
              <p className="text-red-600 font-bold text-lg mb-4">${Number(car.price).toLocaleString()}</p>
              <Link href="/order" className="block text-center bg-red-600 hover:bg-red-700 text-white py-2 rounded font-semibold transition">
                Buy Now
              </Link>
            </div>
          </div>
        )) : (
          <p className="col-span-3 text-center text-gray-500 py-20">No cars available at the moment.</p>
        )}
      </div>
    </div>
  )
}
