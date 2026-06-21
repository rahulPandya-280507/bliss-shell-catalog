import "./AboutBlissShell.css";
import heroCollage from "../assets/hero/hero-collage-v1.png";

function AboutBlissShell() {
    return (
        <section className="about-bliss-shell">

            <div className="about-image">
                <img
                    src={heroCollage}
                    alt="Bliss Shell luxury home decor"
                />
            </div>

            <div className="about-header">
                <span className="section-label">
                    OUR STORY
                </span>

                <h2>
                    Inspired by the sea.
                    Crafted for timeless homes.
                </h2>
            </div>

            <div className="about-description">
                <p>
                    Bliss Shell transforms coastal inspiration into
                    handcrafted décor designed to elevate everyday
                    spaces. Every piece is thoughtfully created to
                    bring elegance, warmth, and timeless character
                    into modern interiors.
                </p>

                <p>
                    Rooted in the beauty of the ocean and refined
                    through contemporary design, our collections are
                    created for homes that appreciate subtle luxury,
                    meaningful craftsmanship, and enduring style.
                </p>

                <button className="hero-btn">
                    Discover Bliss Shell

                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                    >
                        <path
                            d="M5 12H19M19 12L12 5M19 12L12 19"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </div>

        </section>
    );
}

export default AboutBlissShell;