import { useEffect, useRef } from 'react'

export default function Slider({ children, interval=2200 }){
  const ref = useRef(null)
  useEffect(()=>{
    const el = ref.current
    let i = 0
    const id = setInterval(()=>{
      if(!el) return
      const w = el.clientWidth
      i = (i+1) % el.children.length
      el.scrollTo({ left: i*w, behavior: 'smooth' })
    }, interval)
    return ()=>clearInterval(id)
  }, [interval])
  return (
    <div className="overflow-x-auto no-scrollbar">
      <div ref={ref} className="flex snap-x snap-mandatory">
        {Array.isArray(children) ? children.map((c,i)=>(
          <div key={i} className="min-w-full snap-center">{c}</div>
        )) : <div className="min-w-full snap-center">{children}</div>}
      </div>
    </div>
  )
}
