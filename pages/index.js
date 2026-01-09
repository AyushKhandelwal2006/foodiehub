import { useState, useEffect, useRef } from "react"
import Header from "../components/Header"
import Hero from "../components/Hero"
import FoodCard from "../components/FoodCard"
import { menu } from "../data/menu"

export default function Home() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const cardsRef = useRef([])

  const filteredMenu = menu.filter(item => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase())
    const matchesCategory =
      category === "All" || item.category === category
    return matchesSearch && matchesCategory
  })

  // Reveal animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show")
          }
        })
      },
      { threshold: 0.1 }
    )

    cardsRef.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [filteredMenu])

  return (
    <>
      <Header />
      <Hero />

      {/* MENU SECTION */}
      <section id="menu" className="bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">

          {/* Sticky Category Bar */}
          <div className="sticky top-[72px] z-40 bg-[#0a0a0a]/90 backdrop-blur border-b border-white/10">
            <div className="flex gap-3 px-6 py-4 overflow-x-auto">
              {["All", "Mains", "Desserts"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition ${
                    category === cat
                      ? "bg-orange-500"
                      : "bg-white/10 hover:bg-white/20"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div className="px-6 mt-6">
            <input
              type="text"
              placeholder="Search for dishes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full p-3 rounded-lg bg-black/40 border border-white/10 outline-none"
            />
          </div>

          {/* Food Grid */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredMenu.length === 0 ? (
              <p className="text-gray-400 text-center col-span-full mt-10">
                😔 No dishes match your search
              </p>
            ) : (
              filteredMenu.map((item, index) => (
                <div
                  key={item.id}
                  ref={el => (cardsRef.current[index] = el)}
                  className="reveal"
                >
                  <FoodCard item={item} />
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  )
}
