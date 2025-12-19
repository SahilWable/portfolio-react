import React from "react";
import { Play } from "lucide-react";

export default function HotstarClone() {
  const movies = [
    { id: 1, title: "Avengers", image: "https://via.placeholder.com/200x280" },
    { id: 2, title: "Iron Man", image: "https://via.placeholder.com/200x280" },
    { id: 3, title: "Thor", image: "https://via.placeholder.com/200x280" },
    { id: 4, title: "Loki", image: "https://via.placeholder.com/200x280" },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-gray-900">
        <h1 className="text-2xl font-bold text-blue-500">Disney+ Hotstar</h1>
        <button className="bg-blue-600 px-4 py-2 rounded-lg">Subscribe</button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[60vh] bg-[url('https://via.placeholder.com/1200x500')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/60 flex flex-col justify-center px-10">
          <h2 className="text-4xl font-bold mb-4">Avengers: Endgame</h2>
          <p className="max-w-xl mb-6">
            After the devastating events of Infinity War, the Avengers assemble once more.
          </p>
          <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl w-fit">
            <Play /> Watch Now
          </button>
        </div>
      </section>

      {/* Movie Row */}
      <section className="px-6 py-8">
        <h3 className="text-xl font-semibold mb-4">Popular Movies</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {movies.map((movie) => (
            <div key={movie.id} className="hover:scale-105 transition">
              <img src={movie.image} alt={movie.title} className="rounded-xl" />
              <p className="mt-2 text-center">{movie.title}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
