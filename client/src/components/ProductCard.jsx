export default function ProductCard({p, onClick}){
  return (
    <div className="card overflow-hidden">
      <button className="text-left" onClick={onClick}>
        <div className="aspect-[4/3] bg-gray-100 grid place-items-center">
          <span className="text-gray-400">Image</span>
        </div>
        <div className="p-3">
          <div className="font-medium">{p.title}</div>
          <div className="text-sm text-gray-500">{p.fit} • {p.gender}</div>
          <div className="mt-1 font-semibold">₹{p.price}</div>
        </div>
      </button>
    </div>
  )
}
