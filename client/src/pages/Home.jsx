import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../lib/api'
import Slider from '../components/Slider'

export default function Home(){
  const [featured, setFeatured] = useState([])
  useEffect(()=>{
    api.get('/products?sort=price-asc').then(res=> setFeatured(res.data.slice(0,5)))
  },[])

  return (
    <div className="mt-6">
      <div className="relative h-[340px] md:h-[420px] rounded-2xl overflow-hidden bg-black">
        <img src="http://localhost:4000/images/hero.jpg" alt="Hero" className="w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center text-white">
            <div className="text-4xl md:text-6xl font-bold tracking-tight">Find Your Aesthetic</div>
            <div className="mt-3 text-white/80">Oversize • Drop Shoulder • Hoodies • Street wear</div>
            <Link to="/catalog/all" className="btn btn-primary mt-5">Shop Now</Link>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Trending Tees</h2>
      <Slider>
        {featured.map(p => (
          <div key={p.id} className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
            {featured.map(x => (
              <Link key={x.id} to={`/catalog/all?q=${encodeURIComponent(x.title.split(' ')[0])}`} className="card">
                <div className="aspect-[4/3] bg-gray-100 grid place-items-center">
                  <span className="text-gray-400">{x.title}</span>
                </div>
                <div className="p-3">
                  <div className="font-medium">{x.title}</div>
                  <div className="text-sm text-gray-500">{x.fit} • {x.gender}</div>
                  <div className="mt-1 font-semibold">₹{x.price}</div>
                </div>
              </Link>
            ))}
          </div>
        ))}
      </Slider>
    </div>
  )
}
