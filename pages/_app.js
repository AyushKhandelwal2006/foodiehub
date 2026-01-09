import "../styles/globals.css"
import { CartProvider, useCart } from "../context/CartContext"
import { AuthProvider } from "../context/AuthContext"
import Toast from "../components/Toast"

function AppWrapper({ Component, pageProps }) {
  const { toast } = useCart()
  return (
    <>
      <Component {...pageProps} />
      <Toast message={toast} />
    </>
  )
}

export default function App(props) {
  return (
    <AuthProvider>
      <CartProvider>
        <AppWrapper {...props} />
      </CartProvider>
    </AuthProvider>
  )
}
