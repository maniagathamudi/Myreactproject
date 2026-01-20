import React, { useState } from "react";

const moviesList = [
  { id: 1, title: "Inception", rating: "⭐ 8.8", img: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg" },
  { id: 2, title: "Interstellar", rating: "⭐ 8.6", img: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" },
  { id: 3, title: "Avengers: Endgame", rating: "⭐ 8.4", img: "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg" },
  { id: 4, title: "The Dark Knight", rating: "⭐ 9.0", img: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { id: 5, title: "Titanic", rating: "⭐ 7.8", img: "https://image.tmdb.org/t/p/w500/kHXEpyfl6zqn8a6YuozZUujufXf.jpg" },
  { id: 6, title: "Joker", rating: "⭐ 8.5", img: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
  { id: 7, title: "The Matrix", rating: "⭐ 8.7", img: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
  { id: 8, title: "Forrest Gump", rating: "⭐ 8.8", img: "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg" },
  { id: 9, title: "The Lion King", rating: "⭐ 8.5", img: "https://image.tmdb.org/t/p/w500/2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg" },
  { id: 10, title: "Gladiator", rating: "⭐ 8.5", img: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg" },
  { id: 11, title: "Spider-Man: No Way Home", rating: "⭐ 8.2", img: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg" },
  { id: 12, title: "The Godfather", rating: "⭐ 9.2", img: "https://image.tmdb.org/t/p/w500/eEslKSwcqmiNS6va24Pbxf2UKmJ.jpg" },
];

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredMovies = moviesList.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      {/* Header */}
      <header style={{ textAlign: "center", padding: "20px", background: "#333", color: "#fff" }}>
        <h1>Movies App</h1>
      </header>

      {/* Search Bar */}
      <div style={{ textAlign: "center", margin: "20px" }}>
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", width: "300px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
      </div>

      {/* Movies Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px",
        padding: "20px"
      }}>
        {filteredMovies.length > 0 ? (
          filteredMovies.map(movie => (
            <div key={movie.id} style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
              textAlign: "center"
            }}>
              <img src={movie.img} alt={movie.title} style={{ width: "100%", height: "300px", objectFit: "cover" }} />
              <div style={{ padding: "10px" }}>
                <h3>{movie.title}</h3>
                <p>{movie.rating}</p>
              </div>
            </div>
          ))
        ) : (
          <p style={{ gridColumn: "1/-1", textAlign: "center" }}>No movies found!</p>
        )}
      </div>

      {/* Footer */}
      <footer style={{
        textAlign: "center",
        padding: "15px",
        background: "#333",
        color: "#fff",
        marginTop: "20px"
      }}>
        <p>&copy; 2026 Movies App. All rights reserved.</p>
      </footer>
    </div>
  );
}

function Home() {
  return (
    <div className="hero">
      <h1>Welcome to Movies App</h1>
      <p>Browse popular movies using React</p>
     

    </div>
  );
}


