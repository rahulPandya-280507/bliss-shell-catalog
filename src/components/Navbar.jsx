import "./Navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
    return (
        <header className="navbar">
            <div className="container">
                <div className="navbar-content">

                    <img
                        src={logo}
                        alt="Bliss Shell"
                        className="navbar-logo"
                    />

                    <h1 className="navbar-title">
                        Bliss Shell
                    </h1>

                    <p className="navbar-tagline">
                        Handcrafted Coastal Luxury
                    </p>

                </div>
            </div>
        </header>
    );
}

export default Navbar;