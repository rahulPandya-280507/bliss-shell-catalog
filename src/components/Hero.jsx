import "./Hero.css";
import heroCollage from "../assets/hero/hero-collage-v1.png";

function Hero() {
    return (
        <section className="hero">
            <div className="hero-header">
                <span className="hero-label">
                    BLISS SHELL
                </span>

                <h1 className="hero-title">
                    Handcrafted Coastal
                    <br />
                    Luxury
                </h1>
            </div>

            <div className="hero-media">
                <img
                    src={heroCollage}
                    alt="Bliss Shell Collection"
                    className="hero-collage"
                />
            </div>

            <div className="hero-body">
                <p className="hero-description">
                    Inspired by the sea.
                    Designed for timeless interiors.
                </p>

                <button className="hero-btn">
                    <span>Discover Bliss Shell</span>
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M5 12H19M19 12L13 6M19 12L13 18"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </div>
        </section>
    );
}

export default Hero;