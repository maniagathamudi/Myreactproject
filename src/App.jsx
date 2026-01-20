import React, { useState } from "react";

export default function App() {
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const movies = [
    { id: 1, title: "Inception", rating: "⭐ 8.8", img: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg" },
    { id: 2, title: "Interstellar", rating: "⭐ 8.6", img: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" },
    { id: 3, title: "Avengers: Endgame", rating: "⭐ 8.4", img: "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg" },
    { id: 4, title: "Joker", rating: "⭐ 8.5", img: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
    { id: 5, title: "Batman Begins", rating: "⭐ 8.2", img: "https://image.tmdb.org/t/p/w500/8RW2runSEc34IwKN2D1aPcJd2UL.jpg" },
    { id: 6, title: "Avatar", rating: "⭐ 7.9", img: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg" }
  ];

  const filteredMovies = movies.filter(m =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  const NavItem = ({ name }) => (
    <div
      onClick={() => {
        setPage(name);
        setMenuOpen(false);
      }}
      style={{
        padding: "10px 0",
        cursor: "pointer",
        color: page === name ? "white" : "#aaa",
        fontWeight: page === name ? "bold" : "normal"
      }}
    >
      {name.toUpperCase()}
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#141414", color: "white", fontFamily: "Arial" }}>

      {/* 🔴 NAVBAR */}
      <nav style={{ background: "black", padding: "15px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ color: "red", cursor: "pointer" }} onClick={() => setPage("home")}>
          MOVIEFLEX
        </h2>

        {/* Desktop Menu */}
        <div className="desktop" style={{ display: "flex", gap: "25px" }}>
          {["home", "movies", "search", "about"].map(item => (
            <span
              key={item}
              onClick={() => setPage(item)}
              style={{
                cursor: "pointer",
                color: page === item ? "white" : "#aaa",
                fontWeight: page === item ? "bold" : "normal"
              }}
            >
              {item.toUpperCase()}
            </span>
          ))}
        </div>

        {/* Hamburger */}
        <div
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", fontSize: "26px", cursor: "pointer" }}
          className="hamburger"
        >
          ☰
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ background: "#000", padding: "20px", textAlign: "center" }}>
          <NavItem name="home" />
          <NavItem name="movies" />
          <NavItem name="search" />
          <NavItem name="about" />
        </div>
      )}

      {/* 🏠 HOME */}
      {page === "home" && (
        <div
          style={{
            height: "90vh",
            backgroundImage: "url(https://images.unsplash.com/photo-1524985069026-dd778a71c7b4)",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <div style={{ background: "rgba(0,0,0,0.6)", height: "100%", display: "flex", alignItems: "center", paddingLeft: "50px" }}>
            <div>
              <h1 style={{ fontSize: "48px" }}>Unlimited Movies</h1>
              <p style={{ fontSize: "20px", maxWidth: "500px" }}>
                Stream and explore movies with a beautiful React UI
              </p>
              <button
                onClick={() => setPage("movies")}
                style={{
                  marginTop: "20px",
                  padding: "12px 25px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Browse Movies
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🎬 MOVIES */}
      {page === "movies" && (
        <div style={{ padding: "30px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
          {movies.map(movie => (
            <div
              key={movie.id}
              style={{
                width: "200px",
                background: "#111",
                borderRadius: "10px",
                overflow: "hidden",
                transition: "transform 0.3s"
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.1)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img src={movie.img} alt={movie.title} style={{ width: "100%", height: "280px", objectFit: "cover" }} />
              <div style={{ padding: "10px", textAlign: "center" }}>
                <h4>{movie.title}</h4>
                <p>{movie.rating}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 🔍 SEARCH */}
      {page === "search" && (
        <div style={{ padding: "30px", textAlign: "center" }}>
          <input
            placeholder="Search movies..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ padding: "10px", width: "260px", borderRadius: "5px" }}
          />
          <div style={{ marginTop: "20px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
            {filteredMovies.map(movie => (
              <div key={movie.id} style={{ width: "180px", background: "#111", borderRadius: "8px" }}>
                <img src={movie.img} alt="" style={{ width: "100%", height: "240px", objectFit: "cover" }} />
                <p style={{ padding: "8px" }}>{movie.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ℹ️ ABOUT */}
      {page === "about" && (
        <div
          style={{
            minHeight: "80vh",
            backgroundImage: "url(https://images.unsplash.com/photo-1489599849927-2ee91cede3ba)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <div style={{ background: "rgba(0,0,0,0.7)", padding: "40px", borderRadius: "15px", maxWidth: "600px", textAlign: "center" }}>
            <h2>About Us</h2>
            <p>
              MOVIEFLEX is a stylish single-file React Movies App with navigation,
              search, animations, and a responsive hamburger menu.
            </p>
          </div>
        </div>
      )}

      <footer style={{ background: "#000", color: "#aaa", marginTop: "40px", padding: "30px 20px" }}>
  <div style={{ maxWidth: "1100px", margin: "auto" }}>

    <p style={{ marginBottom: "20px" }}>Questions? Call 000-800-919-1694</p>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "15px", fontSize: "14px" }}>
      <span>FAQ</span>
      <span>Help Centre</span>
      <span>Account</span>
      <span>Media Centre</span>
      <span>Investor Relations</span>
      <span>Jobs</span>
      <span>Ways to Watch</span>
      <span>Terms of Use</span>
      <span>Privacy</span>
      <span>Cookie Preferences</span>
      <span>Corporate Information</span>
      <span>Contact Us</span>
    </div>

    <p style={{ marginTop: "25px", fontSize: "13px" }}>
      © 2026 Movies App • Built with React
    </p>

  </div>
</footer>


      {/* 📱 MOBILE STYLES */}
      <style>{`
        @media (max-width: 768px) {
          .desktop { display: none; }
          .hamburger { display: block !important; }
        }
      `}</style>

    </div>
  );
}
