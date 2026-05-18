export const dynamic = 'force-dynamic'

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-14 space-y-14">
      <div className="text-center">
        <h1 className="text-4xl font-bold">About CarFest Auto Garage</h1>
        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          At CarFest, we are passionate about cars and committed to providing an exceptional buying experience. Our story began with a simple vision: a dealership that&apos;s transparent, trustworthy, and tailored to your needs.
        </p>
      </div>

      {[
        {
          title: 'Our Mission',
          content: 'We aim to be the go-to car dealership for enthusiasts and families alike, building long-lasting relationships through top-notch vehicles, expert guidance, and unparalleled service.',
        },
        {
          title: 'Our Values',
          list: ['Quality — We only offer carefully selected vehicles meeting our high standards.', 'Transparency — Open, honest communication for a stress-free buying experience.', 'Customer-Centric — We listen, advise, and deliver for you.', 'Community — Committed to supporting local initiatives.'],
        },
        {
          title: 'Our Team',
          content: 'Meet our experienced team — from Cameron Green (Owner & CEO) to Amelia Jones (General Manager) — dedicated to making your car-buying journey seamless and enjoyable.',
        },
        {
          title: 'Awards & Recognition',
          list: ['Best Car Dealer — Customer Service (2012)', 'Best Car Dealer — Value for Money (2019–2023)', 'Best Car Dealer — After Sales (2021, 2023, 2024)'],
        },
      ].map(sec => (
        <div key={sec.title} className="border-l-4 border-red-500 pl-6">
          <h2 className="text-2xl font-bold mb-3">{sec.title}</h2>
          {sec.content && <p className="text-gray-600">{sec.content}</p>}
          {sec.list && <ul className="space-y-2 text-gray-600 list-disc ml-4">{sec.list.map(i => <li key={i}>{i}</li>)}</ul>}
        </div>
      ))}

      <div className="bg-zinc-900 text-white rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-2">Join the CarFest Family</h2>
        <p className="text-gray-300 mb-4">Visit us today and experience the CarFest difference.</p>
        <p className="font-semibold">📞 051-777-000</p>
      </div>
    </div>
  )
}
