import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [academicsOpen, setAcademicsOpen] = useState(false);

  return (
    <header>
      <div className="container">
        <div className="row align-items-center">

          {/* Logo */}
          <div className="col-6 col-lg-3">
            <Link to="/">
              <img
                src="https://rankridgeschools.com/assets/img/logo-4.png"
                alt="Rankridge Logo"
                className="header-logo"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="col-lg-7 d-none d-lg-block">
            <nav className="main-nav">
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>

                {/* Academics (Click only) */}
                <li className="dropdown">
                  <button
                    className="dropdown-toggle"
                    onClick={() => setAcademicsOpen(!academicsOpen)}
                  >
                    Academics 
                  </button>

                  {academicsOpen && (
                    <div className="dropdown-menu">
                      <ul>
                        <li><Link to="/academics/pre-primary" onClick={() => setAcademicsOpen(false)}>Pre Primary</Link></li>
                        <li><Link to="/academics/primary" onClick={() => setAcademicsOpen(false)}>Primary</Link></li>
                        <li><Link to="/academics/middle-secondary" onClick={() => setAcademicsOpen(false)}>Middle to Secondary School</Link></li>
                        <li><Link to="/academics/iit-jee-neet" onClick={() => setAcademicsOpen(false)}>IIT-JEE & NEET Foundation</Link></li>
                        <li><Link to="/academics/cbse" onClick={() => setAcademicsOpen(false)}>CBSE</Link></li>
                        <li><Link to="/academics/state-board" onClick={() => setAcademicsOpen(false)}>State Board</Link></li>
                      </ul>
                    </div>
                  )}
                </li>

                <li><Link to="/admissions">Admissions</Link></li>
                <li><Link to="/student-life">Student Life</Link></li>
                <li><Link to="/events">Events</Link></li>
                <li><Link to="/blog">Blog</Link></li>
              </ul>
            </nav>
          </div>

          {/* Register Button */}
          <div className="col-lg-2 d-none d-lg-flex justify-content-end">
            <Link to="/register" className="btn-2">Register</Link>
          </div>

          {/* Hamburger */}
          <div className="col-6 d-lg-none text-end">
            <button
              className="hamburger-btn"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </div>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-nav">
            <ul>
              <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
              <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>

              <li>
                <button
                  type="button"
                  className="dropdown-toggle"
                  onClick={() => setAcademicsOpen(prev => !prev)}
                >

                  Academics ▾
                </button>

                {academicsOpen && (
                  <ul className="mobile-submenu">
                    <li><Link to="/academics/pre-primary">Pre Primary</Link></li>
                    <li><Link to="/academics/primary">Primary</Link></li>
                    <li><Link to="/academics/middle-secondary">Middle to Secondary</Link></li>
                    <li><Link to="/academics/iit-jee-neet">IIT-JEE & NEET</Link></li>
                    <li><Link to="/academics/cbse">CBSE</Link></li>
                    <li><Link to="/academics/state-board">State Board</Link></li>
                  </ul>
                )}
              </li>

              <li><Link to="/admissions">Admissions</Link></li>
              <li><Link to="/student-life">Student Life</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/register" className="btn-2 mt-2">Register</Link></li>
            </ul>
          </div>
        )}

      </div>
    </header>
  );
}

export default Header;
