import { useEffect, useState } from 'react'
import api from '../lib/api'

const DEFAULTS = [
  { q: "How long is shipping?", a: "3-7 business days in India." },
  { q: "How do I wash my tees?", a: "Cold wash, inside-out, tumble dry low." },
  { q: "Do you accept returns?", a: "Within 7 days for unworn, unwashed products." }
]

export default function FAQs(){
  const [query, setQuery] = useState('')
  const [orderId, setOrderId] = useState('')
  const [result, setResult] = useState(null)

  const filtered = DEFAULTS.filter(x => x.q.toLowerCase().includes(query.toLowerCase()))

  const track = async () => {
    try {
      const { data } = await api.get(`/orders/${encodeURIComponent(orderId)}`)
      setResult(data)
    } catch (e) {
      setResult({ error: 'Order not found' })
    }
  }

  return (
    <div className="mt-8 grid md:grid-cols-2 gap-10">
      <div>
        <h1 className="text-2xl font-semibold mb-3">FAQs</h1>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a question…" className="border rounded-xl px-3 py-2 w-full mb-3" />
        <div className="space-y-3">
          {filtered.map((x,i)=>(
            <details key={i} className="card p-3">
              <summary className="font-medium cursor-pointer">{x.q}</summary>
              <div className="pt-2 text-gray-600">{x.a}</div>
            </details>
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-3">Track Your Order</h2>
        <div className="card p-4 space-y-3">
          <input value={orderId} onChange={e=>setOrderId(e.target.value)} placeholder="Enter Order ID (e.g., ORD-XXXXXX)" className="border rounded-xl px-3 py-2 w-full" />
          <button onClick={track} className="btn btn-primary w-full">Track</button>
          {result && (
            <div className="text-sm">
              {result.error ? <div className="text-red-600">{result.error}</div> : (
                <div>
                  <div><b>Order:</b> {result.id}</div>
                  <div><b>Status:</b> {result.status}</div>
                  <div><b>Total:</b> ₹{result.total}</div>
                  <div className="mt-2">
                    <b>Items:</b>
                    <ul className="list-disc ml-5">
                      {result.items.map((it,i)=>(
                        <li key={i}>{it.title} × {it.qty} ({it.size})</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
