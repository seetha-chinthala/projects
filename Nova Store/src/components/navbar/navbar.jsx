import { useState } from "react";
import "./navbar.css";

function App() {

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      <div className="logo">Stop Watch</div>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#" onClick={closeMenu}>Home</a>
        <a href="#" onClick={closeMenu}>About</a>
        <a href="#" onClick={closeMenu}>Services</a>
        <a href="#" onClick={closeMenu}>Contact</a>
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

    </nav>
  );
}

export default App;