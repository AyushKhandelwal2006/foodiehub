import { X } from "lucide-react"
import { useCart } from "../context/CartContext"
import { useAuth } from "../context/AuthContext"
import { useRouter } from "next/router"

export default function CartDrawer({ open, onClose }) {
  const { cart, increaseQty, decreaseQty, placeOrder } = useCart()
  const { user } = useAuth()
  const router = useRouter()

  if (!open) return null

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex justify-end">
      <div className="w-80 h-full glass p-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Your Cart</h3>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="text-gray-400 text-center mt-10">
            Cart is empty 🛒
          </p>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} className="mb-4">
                <p>{item.name}</p>
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <button onClick={() => decreaseQty(item.id)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>
                  <p>₹{item.price * item.qty}</p>
                </div>
              </div>
            ))}

            <div className="border-t border-white/10 pt-4">
              <p className="flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{total}</span>
              </p>

              <button
                onClick={() => {
                  if (!user) {
                    alert("Please login to place order")
                    return
                  }
                  placeOrder()
                  onClose()
                  router.push("/orders")
                }}
                className="mt-4 w-full bg-orange-500 py-2 rounded-lg"
              >
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
