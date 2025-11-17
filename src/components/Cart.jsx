import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../features/cartslice";

export default function Cart() {
  const { items, totalPrice, totalQuantity } = useSelector(
    (state) => state.cart
  );
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center">
        <p className="text-slate-300">Your cart is empty.</p>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-4">
        Cart <span className="text-sm text-slate-400">({totalQuantity} items)</span>
      </h2>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-slate-900/70 border border-slate-800 rounded-2xl p-4"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-16 h-16 object-contain"
            />
            <div className="flex-1">
              <p className="text-sm font-medium line-clamp-2">{item.title}</p>
              <p className="text-xs text-slate-400">
                {item.quantity} × ${item.price} ={" "}
                <span className="font-semibold text-slate-100">
                  {(item.quantity * item.price).toFixed(2)} $
                </span>
              </p>
            </div>
            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="text-xs px-3 py-2 rounded-xl bg-red-500/80 hover:bg-red-500 text-white font-medium"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-lg font-semibold">
          Total: <span className="text-indigo-400">{totalPrice.toFixed(2)} $</span>
        </p>
        <button
          onClick={() => dispatch(clearCart())}
          className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 text-sm font-medium"
        >
          Clear cart
        </button>
      </div>
    </main>
  );
}
