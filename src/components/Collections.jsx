import "./Collections.css";
import heroCollage from "../assets/hero/hero-collage-v1.png";

function Collections() {
  const collections = [
    {
      title: "Timeless Clocks",
      image: heroCollage,
    },
    {
      title: "Coastal Accents",
      image: heroCollage,
    },
    {
      title: "Decorative Essentials",
      image: heroCollage,
    },
    {
      title: "Corporate Gifting",
      image: heroCollage,
    },
  ];

  return (
    <section className="collections" id="collections">
      <div className="collections-header">
        <span>OUR COLLECTIONS</span>

        <h2>
          Discover handcrafted coastal décor
          designed to elevate timeless interiors.
        </h2>
      </div>

      <div className="collections-grid">
        {collections.map((item, index) => (
          <article
            key={index}
            className="collection-card"
          >
            <img
              src={item.image}
              alt={item.title}
            />

            <div className="collection-overlay">
              <h3>{item.title}</h3>

              <span>
                Explore →
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Collections;