export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-gray-300 text-center py-8 mt-12">
      <p className="text-sm">&copy; {new Date().getFullYear()} CarFest Inc. All rights reserved.</p>
      <div className="flex justify-center gap-5 mt-3 text-xl">
        {[
          ['https://facebook.com', 'f'],
          ['https://instagram.com', 'ig'],
          ['https://twitter.com', 'tw'],
          ['https://youtube.com', 'yt'],
        ].map(([href, label]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer"
            className="hover:text-white transition uppercase text-xs font-bold tracking-widest">
            {label}
          </a>
        ))}
      </div>
    </footer>
  )
}
