import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <header className="bg-slate-900/80 border-b border-slate-800 sticky top-0 z-20 backdrop-blur">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-xl bg-indigo-500 flex items-center justify-center text-lg font-bold">
            🛍️
          </span>
          <span className="font-semibold text-lg">FakeStore Redux</span>
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-indigo-400 transition ${
                isActive ? "text-indigo-400" : "text-slate-200"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-700 hover:border-indigo-400 hover:bg-slate-800 transition ${
                isActive ? "border-indigo-400" : ""
              }`
            }
          >
            <span>Cart</span>
            <span className="text-xs bg-indigo-500 text-white rounded-full px-2 py-0.5">
              {totalQuantity}
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
