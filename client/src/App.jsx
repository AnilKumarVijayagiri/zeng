import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import Contact from './pages/Contact.jsx'
import FAQs from './pages/FAQs.jsx'
import Cart from './pages/Cart.jsx'
import { CartProvider, useCart } from './state/cart.jsx'
import { useEffect, useState } from 'react'
import api from './lib/api.js'

const Header = () => {
  const nav = useNavigate()
  const [query, setQuery] = useState('')
  const { count } = useCart()
  const user = JSON.parse(localStorage.getItem('zeng_user') || 'null')

  const onSearch = (e) => {
    e.preventDefault()
    nav(`/catalog/all?q=${encodeURIComponent(query)}`)
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        <div className="text-2xl font-bold"><NavLink to="/">ZENG</NavLink></div>
        <div className="relative group">
          <button className="btn btn-ghost">Catalog ▾</button>
          <div className="absolute hidden group-hover:block bg-white border rounded-xl shadow p-2">
            {['Aesthetic wear','Over Size wear','Drop Shoulder','Hoodies','Street wear'].map(c => (
              <div key={c}>
                <NavLink className="block px-3 py-2 hover:bg-gray-50 rounded-lg" to={`/catalog/${encodeURIComponent(c)}`}>{c}</NavLink>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={onSearch} className="flex-1 flex">
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tees…" className="w-full border rounded-l-xl px-3 py-2" />
          <button className="btn btn-primary rounded-l-none">Search</button>
        </form>

        <NavLink to="/faqs" className="px-2 py-1 hover:underline">FAQs</NavLink>
        <NavLink to="/contact" className="px-2 py-1 hover:underline">Contact</NavLink>
        <NavLink to="/cart" className="px-2 py-1">🛒 <span className="text-sm">({count})</span></NavLink>

        {user ? (
          <div className="px-2">👤 {user.name || user.email}</div>
        ) : (
          <button onClick={async()=>{
            const email = prompt('Enter email to login:')
            if(!email) return;
            const { data } = await api.post('/auth/login',{ email })
            localStorage.setItem('zeng_user', JSON.stringify(data.user))
            alert('Logged in as ' + data.user.email)
            location.reload()
          }} className="btn btn-ghost">Login</button>
        )}
      </div>
    </header>
  )
}

const Footer = () => (
  <footer className="border-t mt-16">
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 items-center">
      <div>
        <div className="text-2xl font-bold mb-2">ZENG</div>
        <p className="text-sm text-gray-600">Elevate your everyday aesthetic.</p>
      </div>
      <div className="text-sm text-gray-600">
        <NavLink to="/faqs" className="block hover:underline">FAQs & Order Tracking</NavLink>
        <NavLink to="/contact" className="block hover:underline">Contact Us</NavLink>
      </div>
      <div className="flex items-center gap-4 justify-start md:justify-end text-2xl">
        <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">📸</a>
        <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">▶️</a>
        <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Twitter X">𝕏</a>
      </div>
    </div>
  </footer>
)

export default function App(){
  return (
    <CartProvider>
      <Header />
      <main className="max-w-6xl mx-auto px-4">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/catalog/:category" element={<Catalog/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/faqs" element={<FAQs/>} />
          <Route path="/cart" element={<Cart/>} />
        </Routes>
      </main>
      <Footer />
    </CartProvider>
  )
}
