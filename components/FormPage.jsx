'use client'
import { useFormState, useFormStatus } from 'react-dom'

function Submit({ label }) {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending}
      className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition">
      {pending ? 'Submitting…' : label}
    </button>
  )
}

export default function FormPage({ title, action, submitLabel, fields }) {
  const [state, dispatch] = useFormState(action, null)

  if (state?.success) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="text-2xl font-bold mb-2">Submitted!</h2>
        <p className="text-gray-500">Thank you. We&apos;ll be in touch soon.</p>
        <a href="/" className="mt-4 inline-block text-red-600 hover:underline">Back to Home</a>
      </div>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto px-4 py-14">
      <h1 className="text-3xl font-bold mb-8">{title}</h1>
      {state?.error && <div className="bg-red-50 text-red-700 border border-red-200 rounded px-4 py-3 mb-6 text-sm">{state.error}</div>}
      <form action={dispatch} className="space-y-5">
        {fields.map(f => (
          <div key={f.name}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
            {f.type === 'textarea' ? (
              <textarea name={f.name} rows={f.rows || 4} placeholder={f.placeholder}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
            ) : f.type === 'select' ? (
              <select name={f.name}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500">
                {f.options.map(o => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input type={f.type || 'text'} name={f.name} placeholder={f.placeholder} required={f.required}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
            )}
          </div>
        ))}
        <Submit label={submitLabel} />
      </form>
    </div>
  )
}
