import { useState } from 'react'
import { useCart } from '../state/cart'
import api from '../lib/api'

export default function Cart(){
  const { items, updateQty, remove, total, clear } = useCart()
  const [address, setAddress] = useState('')
  const [method, setMethod] = useState('COD')
  const [order, setOrder] = useState(null)
  const [err, setErr] = useState(null)

  const checkout = async () => {
    try {
      const { data } = await api.post('/checkout', { items, address, method })
      setOrder(data.order)
      clear()
    } catch (e) {
      setErr(e.response?.data?.error || 'Payment failed')
    }
  }

  return (
    <div className="mt-8">
      <h1 className="text-2xl font-semibold mb-3">Your Cart</h1>
      {items.length === 0 ? <div>Your cart is empty.</div> : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-3">
            {items.map((it,i)=>(
              <div key={i} className="card p-3 flex items-center gap-3">
                <div className="w-20 h-16 bg-gray-100 grid place-items-center text-gray-400">IMG</div>
                <div className="flex-1">
                  <div className="font-medium">{it.title}</div>
                  <div className="text-sm text-gray-500">Size {it.size}</div>
                </div>
                <input type="number" min="1" value={it.qty} onChange={e=>updateQty(it.id,it.size,Number(e.target.value))} className="border rounded-xl w-16 px-2 py-1" />
                <div className="w-24 text-right font-semibold">₹{it.qty*it.price}</div>
                <button onClick={()=>remove(it.id,it.size)} className="px-2">✕</button>
              </div>
            ))}
          </div>
          <div className="card p-4 space-y-3 h-fit">
            <div className="font-semibold">Order Summary</div>
            <div className="flex justify-between"><span>Subtotal</span><span>₹{total}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>₹0</span></div>
            <div className="flex justify-between font-semibold"><span>Total</span><span>₹{total}</span></div>
            <textarea value={address} onChange={e=>setAddress(e.target.value)} placeholder="Delivery address" className="border rounded-xl w-full px-3 py-2" />
            <select value={method} onChange={e=>setMethod(e.target.value)} className="border rounded-xl w-full px-3 py-2">
              <option>COD</option>
              <option>UPI</option>
              <option>Card</option>
            </select>
            <button onClick={checkout} className="btn btn-primary w-full">Checkout</button>
            {err && <div className="text-red-600 text-sm">{err}</div>}
            {order && (
              <div className="text-sm">
                <div className="font-semibold">Order placed!</div>
                <div>Order ID: {order.id}</div>
                <div>Status: {order.status}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
