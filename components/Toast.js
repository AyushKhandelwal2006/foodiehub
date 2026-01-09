export default function Toast({ message }) {
  if (!message) return null

  return (
    <div className="fixed top-5 right-5 bg-black/80 text-white px-5 py-3 rounded-lg z-[100]">
      {message}
    </div>
  )
}
