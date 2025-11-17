import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartslice";

export default function ProductDetails() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then(setP);
  }, [id]);

  if (!p) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-orange-400 via-orange-500 to-rose-400">
        <p className="text-white/90 text-sm">Loading product…</p>
      </main>
    );
  }

  const colors = [
    { name: "Pink", value: "#f97373" },
    { name: "Green", value: "#4ade80" },
    { name: "Silver", value: "#e5e7eb" },
    { name: "Black", value: "#020617" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-400 via-orange-500 to-rose-400 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl relative">
        <div className="relative rounded-[2.5rem] bg-white/15 backdrop-blur-2xl border border-white/40 shadow-[0_40px_120px_rgba(0,0,0,0.35)] overflow-hidden p-6 md:p-10">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-6 text-xs text-white/80">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[14px] text-orange-500">
                
              </div>
              <span className="font-medium opacity-80">AirPods Max Style</span>
            </div>
            <nav className="hidden md:flex gap-5">
              {["Mac", "iPad", "iPhone", "Watch", "TV", "Music", "Support"].map(
                (item) => (
                  <button
                    key={item}
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                )
              )}
            </nav>
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-[1.1fr,1.1fr] gap-10 items-center text-white">
            {/* Left */}
            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/70 mb-1">
                  {p.category}
                </p>
                <h1 className="text-3xl md:text-4xl font-semibold mb-2">
                  {p.title}
                </h1>
                <p className="text-[13px] md:text-sm text-white/80 max-w-md leading-relaxed">
                  {p.description}
                </p>
              </div>

              {/* price + button */}
              <div className="flex items-center gap-4">
                <div className="text-lg md:text-2xl font-semibold">
                  ${p.price}
                </div>
                <button
                  onClick={() => dispatch(addToCart(p))}
                  className="px-5 py-2 rounded-full bg-white text-orange-500 text-sm font-semibold shadow-md hover:bg-orange-50 transition"
                >
                  Buy
                </button>
              </div>

              {/* colors */}
              <div>
                <p className="text-xs font-medium mb-2">Colors</p>
                <div className="flex items-center gap-3">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      style={{ backgroundColor: c.value }}
                      className="w-6 h-6 rounded-full border-2 border-white/70 shadow-sm hover:scale-110 transition-transform"
                    />
                  ))}
                </div>
              </div>

              {/* engraving */}
              <div className="space-y-2">
                <p className="text-xs font-medium">Personalize them for free</p>
                <div className="grid gap-2 text-[11px]">
                  <button className="w-full text-left rounded-xl border border-white/60 bg-white/10 px-3 py-2 hover:bg-white/20 transition">
                    <div className="font-medium">Add Engraving</div>
                    <div className="text-[10px] text-white/80">
                      Your text or emoji on them • Free
                    </div>
                  </button>
                  <button className="w-full text-left rounded-xl border border-white/30 bg-transparent px-3 py-2 hover:bg-white/10 transition">
                    No Engraving
                  </button>
                </div>
              </div>

              {p.rating && (
                <p className="text-[11px] text-white/80">
                  Rating: {p.rating.rate} · {p.rating.count} reviews
                </p>
              )}
            </div>

            {/* Right */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center opacity-40">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-[18px] border-white/30" />
              </div>

              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-tr from-white/80 to-white/40 flex items-center justify-center shadow-[0_30px_80px_rgba(0,0,0,0.3)]">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="max-h-52 md:max-h-64 object-contain drop-shadow-[0_15px_35px_rgba(0,0,0,0.35)]"
                  />
                </div>
              </div>

              <div className="absolute bottom-4 right-4 bg-white/15 border border-white/50 rounded-2xl px-3 py-2 text-[10px] text-white/90 backdrop-blur-md">
                <p className="mb-1">What’s in the box</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-white/70 flex items-center justify-center">
                    <span className="text-xs">🎧</span>
                  </div>
                  <span>{p.title.split(" ")[0]} & accessories</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 h-6 w-[60%] mx-auto rounded-full bg-black/20 blur-3xl opacity-60" />
      </div>
    </main>
  );
}
