import { createContext, useContext, useState, useEffect } from "react"

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState([])

  const addToCart = (item) => {
    setCart(prev => {
      const found = prev.find(i => i.id === item.id)
      if (found) {
        return prev.map(i =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        )
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }

  const increaseQty = (id) => {
    setCart(prev =>
      prev.map(i =>
        i.id === id ? { ...i, qty: i.qty + 1 } : i
      )
    )
  }

  const decreaseQty = (id) => {
    setCart(prev =>
      prev
        .map(i =>
          i.id === id ? { ...i, qty: i.qty - 1 } : i
        )
        .filter(i => i.qty > 0)
    )
  }

  const clearCart = () => setCart([])

  const placeOrder = () => {
    if (cart.length === 0) return

    const newOrder = {
      id: "ORD-" + Date.now(),
      items: cart,
      status: "Preparing",
      createdAt: new Date().toLocaleString()
    }

    setOrders(prev => [newOrder, ...prev])
    clearCart()
  }

  // Auto status progression
  useEffect(() => {
    if (orders.length === 0) return

    const interval = setInterval(() => {
      setOrders(prev =>
        prev.map(order => {
          if (order.status === "Preparing")
            return { ...order, status: "Out for Delivery" }
          if (order.status === "Out for Delivery")
            return { ...order, status: "Delivered" }
          return order
        })
      )
    }, 6000)

    return () => clearInterval(interval)
  }, [orders])

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        addToCart,
        increaseQty,
        decreaseQty,
        clearCart,
        placeOrder
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
