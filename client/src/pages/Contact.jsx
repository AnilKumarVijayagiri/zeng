import { useState } from 'react'
import api from '../lib/api'

export default function Contact(){
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await api.post('/contact', { email, phone, message })
      setStatus(data.message)
      setEmail(''); setPhone(''); setMessage('')
    } catch (e) {
      setStatus(e.response?.data?.error || 'Something went wrong')
    }
  }

  return (
    <div className="max-w-lg mx-auto mt-10">
      <h1 className="text-2xl font-semibold mb-4">Contact Us</h1>
      <form onSubmit={submit} className="card p-4 space-y-3">
        <input className="border rounded-xl px-3 py-2 w-full" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input className="border rounded-xl px-3 py-2 w-full" placeholder="Phone (optional)" value={phone} onChange={e=>setPhone(e.target.value)} />
        <textarea className="border rounded-xl px-3 py-2 w-full" rows="5" placeholder="How can we help?" value={message} onChange={e=>setMessage(e.target.value)} required />
        <button className="btn btn-primary w-full">Send</button>
        {status && <div className="text-sm text-center">{status}</div>}
      </form>
    </div>
  )
}
