import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import api from '../lib/api'
import ProductCard from '../components/ProductCard'
import { useCart } from '../state/cart'

export default function Catalog(){
  const { category } = useParams()
  const [params] = useSearchParams()
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(false)
  const [active, setActive] = useState(null)
  const { add } = useCart()

  const q = params.get('q') || ''
  const gender = params.get('gender') || ''
  const sort = params.get('sort') || ''

  useEffect(()=>{
    setLoading(true)
    const cat = category === 'all' ? '' : category
    const url = `/products?${cat?`category=${encodeURIComponent(cat)}&`:''}${q?`q=${encodeURIComponent(q)}&`:''}${gender?`gender=${gender}&`:''}${sort?`sort=${sort}&`:''}`
    api.get(url).then(res=> setList(res.data)).finally(()=> setLoading(false))
  },[category,q,gender,sort])

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{category==='all'?'All Products':category}</h1>
        <div className="flex items-center gap-2">
          <select defaultValue={gender} onChange={e=>location.search=`?gender=${e.target.value||''}${sort?`&sort=${sort}`:''}${q?`&q=${encodeURIComponent(q)}`:''}`} className="border rounded-xl px-3 py-2">
            <option value="">All Genders</option>
            <option>Men</option>
            <option>Women</option>
            <option>Unisex</option>
          </select>
          <select defaultValue={sort} onChange={e=>location.search=`?sort=${e.target.value||''}${gender?`&gender=${gender}`:''}${q?`&q=${encodeURIComponent(q)}`:''}`} className="border rounded-xl px-3 py-2">
            <option value="">Sort</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      {loading ? <div className="py-10">Loading…</div> : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
          {list.map(p => (
            <ProductCard key={p.id} p={p} onClick={()=> setActive(p)} />
          ))}
        </div>
      )}

      {active && (
        <div className="fixed inset-0 bg-black/50 grid place-items-center p-4" onClick={()=>setActive(null)}>
          <div className="bg-white max-w-md w-full rounded-2xl p-4" onClick={e=>e.stopPropagation()}>
            <div className="font-semibold text-lg">{active.title}</div>
            <div className="text-sm text-gray-500">{active.category} • {active.fit} • {active.gender}</div>
            <div className="aspect-[4/3] bg-gray-100 grid place-items-center my-3"><span className="text-gray-400">Image</span></div>
            <div>{active.description}</div>
            <div className="mt-3 font-semibold">₹{active.price}</div>
            <div className="mt-3 flex items-center gap-2">
              {active.sizes.map(s => (
                <button key={s} onClick={()=>{ add(active, s); alert('Added to cart') }} className="btn btn-ghost">{s}</button>
              ))}
            </div>
            <div className="mt-4 text-right">
              <button onClick={()=>setActive(null)} className="btn">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
