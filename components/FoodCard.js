import { useCart } from "../context/CartContext"

export default function FoodCard({ item }) {
  const { cart, addToCart, increaseQty, decreaseQty } = useCart()
  const cartItem = cart.find(i => i.id === item.id)

  return (
    <div className="glass rounded-xl overflow-hidden transition transform hover:scale-[1.03] hover:shadow-2xl active:scale-[0.98]">
      <img
        src={item.image}
        alt={item.name}
        className="h-40 w-full object-cover"
      />

      <div className="p-4">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">{item.name}</h3>
          <span className="text-xs bg-green-600 px-2 py-0.5 rounded">
            {item.tag}
          </span>
        </div>

        <p className="text-sm text-gray-400 mt-1">
          {item.desc}
        </p>

        <p className="mt-2 font-semibold">₹{item.price}</p>

        {cartItem ? (
          <div className="flex items-center justify-between mt-3">
            <button
              onClick={() => decreaseQty(item.id)}
              className="px-3 py-1 bg-white/10 rounded"
            >
              −
            </button>
            <span className="font-semibold">{cartItem.qty}</span>
            <button
              onClick={() => increaseQty(item.id)}
              className="px-3 py-1 bg-white/10 rounded"
            >
              +
            </button>
          </div>
        ) : (
          <button
            onClick={() => addToCart(item)}
            className="mt-3 w-full bg-orange-500 py-2 rounded-lg"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  )
}
