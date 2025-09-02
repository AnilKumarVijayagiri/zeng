import { createContext, useContext, useMemo, useState } from 'react'

const Ctx = createContext(null)

export function CartProvider({ children }){
  const [items, setItems] = useState([]) // {id, size, qty, title, price}
  const add = (p, size) => {
    setItems(prev => {
      const idx = prev.findIndex(x => x.id===p.id && x.size===size)
      if (idx>=0){
        const copy = [...prev]; copy[idx] = { ...copy[idx], qty: copy[idx].qty+1 }
        return copy
      }
      return [...prev, { id: p.id, size, qty: 1, title: p.title, price: p.price, image: p.image }]
    })
  }
  const remove = (id,size) => setItems(prev => prev.filter(x => !(x.id===id && x.size===size)))
  const updateQty = (id,size,qty) => setItems(prev => prev.map(x => x.id===id && x.size===size ? { ...x, qty } : x))
  const clear = () => setItems([])
  const count = items.reduce((s,x)=>s+x.qty,0)
  const total = items.reduce((s,x)=>s+x.qty*x.price,0)
  const value = useMemo(()=>({items, add, remove, updateQty, clear, count, total}),[items])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export const useCart = () => useContext(Ctx)
