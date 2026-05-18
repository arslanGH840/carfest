export const dynamic = 'force-dynamic'

'use client'
import { useState, useEffect, useCallback } from 'react'

const TABS = ['Featured Cars', 'Cars', 'Orders', 'Contacts', 'Reviews', 'Marquee', 'Admins']

const API = {
  featured: '/api/featured',
  cars: '/api/cars',
  orders: '/api/orders',
  contacts: '/api/contacts',
  reviews: '/api/reviews',
  marquee: '/api/marquee',
  admins: '/api/admins',
}

const TAB_API = ['featured', 'cars', 'orders', 'contacts', 'reviews', 'marquee', 'admins']

function useData(endpoint) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const res = await fetch(endpoint)
    const json = await res.json()
    setData(json.data || [])
    setLoading(false)
  }, [endpoint])

  useEffect(() => { load() }, [load])
  return { data, loading, reload: load }
}

async function del(endpoint, id, reload) {
  if (!confirm('Delete this item?')) return
  await fetch(`${endpoint}/${id}`, { method: 'DELETE' })
  reload()
}

// ── Car form (shared for cars & featured_cars) ─────────────────────────────
function CarForm({ endpoint, item, onDone }) {
  const [f, setF] = useState(item || { name: '', model: '', mileage: '', engine: '', transmission: '', price: '', image: '' })
  const set = k => e => setF(p => ({ ...p, [k]: e.target.value }))

  async function submit(ev) {
    ev.preventDefault()
    const method = item ? 'PUT' : 'POST'
    const url = item ? `${endpoint}/${item.id}` : endpoint
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
    onDone()
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-2 gap-3 bg-gray-50 p-4 rounded-lg border mb-4">
      {[['name', 'Name'], ['model', 'Model'], ['mileage', 'Mileage'], ['engine', 'Engine'], ['transmission', 'Transmission'], ['price', 'Price'], ['image', 'Image URL']].map(([k, l]) => (
        <div key={k} className={k === 'image' ? 'col-span-2' : ''}>
          <label className="text-xs font-medium text-gray-600 block mb-1">{l}</label>
          <input value={f[k]} onChange={set(k)} required={k === 'name'}
            className="w-full border rounded px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-red-400" />
        </div>
      ))}
      <div className="col-span-2 flex gap-2">
        <button type="submit" className="bg-red-600 text-white px-4 py-1.5 rounded text-sm hover:bg-red-700">{item ? 'Update' : 'Add'}</button>
        <button type="button" onClick={onDone} className="bg-gray-200 px-4 py-1.5 rounded text-sm hover:bg-gray-300">Cancel</button>
      </div>
    </form>
  )
}

// ── Cars / Featured cars tab ───────────────────────────────────────────────
function CarsTab({ endpoint }) {
  const { data, loading, reload } = useData(endpoint)
  const [editing, setEditing] = useState(null) // null = none, 'new' = new form, object = edit form

  return (
    <div>
      {editing ? (
        <CarForm endpoint={endpoint} item={editing === 'new' ? null : editing} onDone={() => { setEditing(null); reload() }} />
      ) : (
        <button onClick={() => setEditing('new')} className="mb-4 bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">+ Add Car</button>
      )}
      {loading ? <p className="text-gray-400 text-sm">Loading…</p> : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>{['Image', 'Name', 'Model', 'Price', 'Actions'].map(h => <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-gray-600">{h}</th>)}</tr>
            </thead>
            <tbody>
              {data.map(c => (
                <tr key={c.id} className="border-t hover:bg-gray-50">
                  <td className="px-3 py-2"><img src={c.image} alt={c.name} className="w-16 h-10 object-cover rounded" /></td>
                  <td className="px-3 py-2 font-medium">{c.name}</td>
                  <td className="px-3 py-2 text-gray-500">{c.model}</td>
                  <td className="px-3 py-2 text-red-600">${Number(c.price).toLocaleString()}</td>
                  <td className="px-3 py-2 flex gap-2">
                    <button onClick={() => setEditing(c)} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs hover:bg-blue-200">Edit</button>
                    <button onClick={() => del(endpoint, c.id, reload)} className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs hover:bg-red-200">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ── Read-only table with delete ────────────────────────────────────────────
function ReadOnlyTab({ endpoint, cols, colKeys }) {
  const { data, loading, reload } = useData(endpoint)
  return loading ? <p className="text-gray-400 text-sm">Loading…</p> : (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100">
          <tr>{[...cols, 'Actions'].map(h => <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-gray-600">{h}</th>)}</tr>
        </thead>
        <tbody>
          {data.map(r => (
            <tr key={r.id} className="border-t hover:bg-gray-50">
              {colKeys.map(k => <td key={k} className="px-3 py-2 max-w-[180px] truncate">{r[k]}</td>)}
              <td className="px-3 py-2">
                <button onClick={() => del(endpoint, r.id, reload)} className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs hover:bg-red-200">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!data.length && <p className="text-center text-gray-400 py-8 text-sm">No records found.</p>}
    </div>
  )
}

// ── Marquee tab ────────────────────────────────────────────────────────────
function MarqueeTab() {
  const { data, loading, reload } = useData('/api/marquee')
  const [text, setText] = useState('')
  const [editId, setEditId] = useState(null)

  async function save() {
    if (!text.trim()) return
    if (editId) {
      await fetch(`/api/marquee/${editId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ticker: text }) })
    } else {
      await fetch('/api/marquee', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ticker: text }) })
    }
    setText(''); setEditId(null); reload()
  }

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Ticker text…"
          className="flex-1 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-400" />
        <button onClick={save} className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700">{editId ? 'Update' : 'Add'}</button>
        {editId && <button onClick={() => { setEditId(null); setText('') }} className="bg-gray-200 px-3 py-2 rounded text-sm">Cancel</button>}
      </div>
      {loading ? <p className="text-gray-400 text-sm">Loading…</p> : (
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100"><tr>{['Ticker', 'Actions'].map(h => <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-gray-600">{h}</th>)}</tr></thead>
          <tbody>
            {data.map(r => (
              <tr key={r.id} className="border-t hover:bg-gray-50">
                <td className="px-3 py-2">{r.ticker}</td>
                <td className="px-3 py-2 flex gap-2">
                  <button onClick={() => { setEditId(r.id); setText(r.ticker) }} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">Edit</button>
                  <button onClick={() => del('/api/marquee', r.id, reload)} className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

// ── Admins tab ─────────────────────────────────────────────────────────────
function AdminsTab() {
  const { data, loading, reload } = useData('/api/admins')
  const [un, setUn] = useState(''); const [pw, setPw] = useState('')

  async function add(e) {
    e.preventDefault()
    await fetch('/api/admins', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: un, password: pw }) })
    setUn(''); setPw(''); reload()
  }

  return (
    <div>
      <form onSubmit={add} className="flex gap-2 mb-4 flex-wrap">
        <input value={un} onChange={e => setUn(e.target.value)} placeholder="Username" required className="border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-400" />
        <input value={pw} onChange={e => setPw(e.target.value)} type="password" placeholder="Password" required className="border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-400" />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">Add Admin</button>
      </form>
      {loading ? <p className="text-sm text-gray-400">Loading…</p> : (
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100"><tr>{['Username', 'Actions'].map(h => <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-gray-600">{h}</th>)}</tr></thead>
          <tbody>
            {data.map(r => (
              <tr key={r.id} className="border-t hover:bg-gray-50">
                <td className="px-3 py-2">{r.username}</td>
                <td className="px-3 py-2">
                  <button onClick={() => del('/api/admins', r.id, reload)} className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs hover:bg-red-200">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

// ── Main Dashboard ─────────────────────────────────────────────────────────
export default function Dashboard() {
  const [tab, setTab] = useState(0)

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    window.location.href = '/admin/login'
  }

  const content = [
    <CarsTab key="fc" endpoint="/api/featured" />,
    <CarsTab key="c" endpoint="/api/cars" />,
    <ReadOnlyTab key="o" endpoint="/api/orders" cols={['Name', 'Email', 'Phone', 'Vehicle', 'Model', 'Bank']} colKeys={['name', 'email', 'phone_number', 'vehicle_type', 'model', 'bank']} />,
    <ReadOnlyTab key="ct" endpoint="/api/contacts" cols={['Name', 'Email', 'Phone', 'Reason', 'Message']} colKeys={['name', 'email', 'ph_no', 'reason', 'complain']} />,
    <ReadOnlyTab key="r" endpoint="/api/reviews" cols={['Name', 'Email', 'Review']} colKeys={['name', 'email', 'review']} />,
    <MarqueeTab key="m" />,
    <AdminsTab key="a" />,
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-zinc-900 text-white px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg font-bold">🚗 CarFest Admin</h1>
        <button onClick={logout} className="bg-red-600 hover:bg-red-700 px-4 py-1.5 rounded text-sm">Logout</button>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b overflow-x-auto">
        <div className="flex min-w-max">
          {TABS.map((t, i) => (
            <button key={t} onClick={() => setTab(i)}
              className={`px-5 py-3 text-sm font-medium border-b-2 transition whitespace-nowrap ${i === tab ? 'border-red-600 text-red-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {content[tab]}
      </div>
    </div>
  )
}
