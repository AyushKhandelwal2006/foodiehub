import { useCart } from "../context/CartContext"
import { useRouter } from "next/router"
import { ArrowLeft, Package, Truck, CheckCircle } from "lucide-react"

export default function Orders() {
  const { orders } = useCart()
  const router = useRouter()

  const statusStep = (status) => {
    if (status === "Preparing") return 1
    if (status === "Out for Delivery") return 2
    return 3
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-4 py-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-gray-300 hover:text-white mb-6"
        >
          <ArrowLeft size={18} />
          Back to Menu
        </button>

        <h1 className="text-4xl font-bold mb-2">
          My Orders 📦
        </h1>
        <p className="text-gray-400 mb-10">
          Track your delicious journey with us
        </p>

        {/* Empty State */}
        {orders.length === 0 ? (
          <div className="glass p-10 rounded-xl text-center">
            <p className="text-2xl mb-2">🍽️</p>
            <p className="text-gray-400">
              You haven’t placed any orders yet
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map(order => {
              const step = statusStep(order.status)

              return (
                <div
                  key={order.id}
                  className="glass rounded-2xl p-6 shadow-lg"
                >
                  {/* Order Top */}
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                    <div>
                      <p className="text-sm text-gray-400">
                        Order ID
                      </p>
                      <p className="font-semibold">
                        {order.id}
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        {order.createdAt}
                      </p>
                    </div>

                    <span
                      className={`px-4 py-1 rounded-full text-sm font-semibold ${
                        order.status === "Preparing"
                          ? "bg-yellow-400/20 text-yellow-400"
                          : order.status === "Out for Delivery"
                          ? "bg-blue-400/20 text-blue-400"
                          : "bg-green-400/20 text-green-400"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  {/* Timeline */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
                      <span>Preparing</span>
                      <span>On the way</span>
                      <span>Delivered</span>
                    </div>

                    <div className="relative h-2 bg-white/10 rounded-full">
                      <div
                        className={`absolute h-2 rounded-full transition-all duration-700 ${
                          step === 1
                            ? "w-1/3 bg-yellow-400"
                            : step === 2
                            ? "w-2/3 bg-blue-400"
                            : "w-full bg-green-400"
                        }`}
                      />
                    </div>

                    <div className="flex justify-between mt-3">
                      <Package
                        size={18}
                        className={
                          step >= 1
                            ? "text-yellow-400"
                            : "text-gray-500"
                        }
                      />
                      <Truck
                        size={18}
                        className={
                          step >= 2
                            ? "text-blue-400"
                            : "text-gray-500"
                        }
                      />
                      <CheckCircle
                        size={18}
                        className={
                          step === 3
                            ? "text-green-400"
                            : "text-gray-500"
                        }
                      />
                    </div>
                  </div>

                  {/* Items */}
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="text-sm text-gray-400 mb-2">
                      Items in this order
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {order.items.map(item => (
                        <div
                          key={item.id}
                          className="flex justify-between bg-white/5 p-3 rounded-lg"
                        >
                          <div>
                            <p className="font-medium">
                              {item.name}
                            </p>
                            <p className="text-sm text-gray-400">
                              Qty: {item.qty}
                            </p>
                          </div>
                          <p className="font-semibold">
                            ₹{item.price * item.qty}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
