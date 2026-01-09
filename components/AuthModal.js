import { useState } from "react"
import { X } from "lucide-react"
import { useAuth } from "../context/AuthContext"

export default function AuthModal({ open, onClose }) {
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [mode, setMode] = useState("login") // login | signup

  if (!open) return null

  const handleSubmit = () => {
    if (!email) return alert("Please enter email")
    login(email)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
      <div className="glass w-80 p-6 rounded-xl relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3"
        >
          <X />
        </button>

        {/* Title */}
        <h2 className="text-xl font-semibold mb-2">
          {mode === "login" ? "Login" : "Sign Up"}
        </h2>

        <p className="text-sm text-gray-400 mb-4">
          {mode === "login"
            ? "Welcome back!"
            : "Create a new account"}
        </p>

        {/* Input */}
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-black/40 border border-white/10 outline-none"
        />

        {/* Action Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-orange-500 py-2 rounded-lg"
        >
          {mode === "login" ? "Login" : "Sign Up"}
        </button>

        {/* Toggle */}
        <p className="text-sm text-center text-gray-400 mt-4">
          {mode === "login" ? (
            <>
              New here?{" "}
              <button
                onClick={() => setMode("signup")}
                className="text-orange-400"
              >
                Create account
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setMode("login")}
                className="text-orange-400"
              >
                Login
              </button>
            </>
          )}
        </p>

        {/* Guest */}
        <button
          onClick={onClose}
          className="mt-3 w-full text-sm text-gray-400"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  )
}
