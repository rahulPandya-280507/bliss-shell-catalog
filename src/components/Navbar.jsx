import { useState } from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";
import { FiShoppingBag, FiMenu, FiX } from "react-icons/fi";


function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);
    return (
        <header className="navbar">
            <div className="navbar-container">
                <a href="/" className="navbar-logo">
                    <img src={logo} alt="Bliss Shell" />
                </a>

                <nav className="navbar-links">
                    <a href="#collections" onClick={closeMenu}>
                        Collections
                    </a>

                    <a href="#about" onClick={closeMenu}>
                        About
                    </a>

                    <a href="#corporate" onClick={closeMenu}>
                        Corporate Gifting
                    </a>

                    <a href="#contact" onClick={closeMenu}>
                        Contact
                    </a>
                </nav>

                <div className="navbar-actions">
                    <button className="cart-btn">
                        <FiShoppingBag />
                    </button>

                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>
            <div
                className={`mobile-overlay ${menuOpen ? "show" : ""}`}
                onClick={() => setMenuOpen(false)}
            ></div>
            <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>

                <div className="mobile-drawer-header">

                    <img
                        src={logo}
                        alt="Bliss Shell"
                        className="mobile-logo"
                    />

                    <button
                        className="mobile-close-btn"
                        onClick={() => setMenuOpen(false)}
                    >
                        <FiX />
                    </button>

                </div>

                <nav className="mobile-nav-links">

                    <a href="#collections">Collections</a>

                    <a href="#about">About</a>

                    <a href="#corporate">Corporate Gifting</a>

                    <a href="#contact">Contact</a>

                </nav>

                <div className="mobile-nav-footer">

                    <button className="hero-btn">
                        Discover Bliss Shell →
                    </button>

                </div>

            </div>
        </header>
    );
}

export default Navbar;