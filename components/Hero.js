export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      
      {/* Fallback Image (always visible initially) */}
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
        alt="Food background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Video Overlay (loads if allowed) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://cdn.coverr.co/videos/coverr-cooking-pasta-8510/1080p.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold">
          FoodieHub
        </h1>

        <p className="text-lg md:text-2xl text-gray-200 mt-4 max-w-2xl">
          Where cravings meet comfort food
        </p>

        <a
          href="#menu"
          className="mt-10 px-6 py-3 rounded-full bg-orange-500 text-black font-semibold"
        >
          Explore Menu ↓
        </a>
      </div>
    </section>
  )
}


