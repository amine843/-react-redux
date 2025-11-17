import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartslice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <article className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3 shadow-lg shadow-slate-950/40">
      <div className="h-40 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-36 object-contain drop-shadow"
        />
      </div>

      <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>

      <p className="text-indigo-400 font-semibold">${product.price}</p>

      <div className="mt-auto flex gap-2">
        <button
          onClick={() => dispatch(addToCart(product))}
          className="flex-1 text-xs md:text-sm px-3 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-medium transition"
        >
          Add to cart
        </button>

        <Link
          to={`/products/${product.id}`}
          className="flex-1 text-xs md:text-sm px-3 py-2 rounded-xl border border-slate-600 text-slate-100 hover:bg-slate-800 text-center transition"
        >
          Details
        </Link>
      </div>
    </article>
  );
}
