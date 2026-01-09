import Link from "next/link"
import { ShoppingCart, User } from "lucide-react"
import { useState } from "react"
import { useCart } from "../context/CartContext"
import { useAuth } from "../context/AuthContext"
import CartDrawer from "./CartDrawer"
import AuthModal from "./AuthModal"

export default function Header() {
  const { cart } = useCart()
  const { user, logout } = useAuth()

  const [cartOpen, setCartOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 glass px-6 py-4 flex justify-between items-center">
        <h1 className="text-orange-400 font-bold text-xl">
          FoodieHub 🍔
        </h1>

        <div className="flex items-center gap-4">
          {/* Orders */}
          <Link href="/orders" className="text-sm">
            Orders
          </Link>

          {/* User */}
          {user ? (
            <button
              onClick={logout}
              title="Logout"
              className="p-2 bg-white/10 rounded-full"
            >
              <User size={18} />
            </button>
          ) : (
            <button
              onClick={() => setAuthOpen(true)}
              className="text-sm bg-white/10 px-3 py-1 rounded"
            >
              Login
            </button>
          )}

          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative"
          >
            <ShoppingCart />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
