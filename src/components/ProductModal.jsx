import { useState, useEffect, useRef } from "react";
import "./ProductModal.css";

function ProductModal({ product, onClose }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [fade, setFade] = useState(false);

  const touchStartX = useRef(null);

  const nextImage = () => {
    setFade(true);

    setTimeout(() => {
      setCurrentImage((prev) =>
        prev === product.images.length - 1 ? 0 : prev + 1,
      );

      setFade(false);
    }, 150);
  };

  const prevImage = () => {
    setFade(true);

    setTimeout(() => {
      setCurrentImage((prev) =>
        prev === 0 ? product.images.length - 1 : prev - 1,
      );

      setFade(false);
    }, 150);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!touchStartX.current) return;

    const touchEndX = e.changedTouches[0].clientX;

    const diff = touchStartX.current - touchEndX;

    if (diff > 50) {
      nextImage();
    }

    if (diff < -50) {
      prevImage();
    }

    touchStartX.current = null;
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }

      if (e.key === "ArrowRight") {
        nextImage();
      }

      if (e.key === "ArrowLeft") {
        prevImage();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <div className="modal-main">
          <div
            className="modal-image-section"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={product.images[currentImage]}
              alt={product.name}
              className={fade ? "modal-image fading" : "modal-image"}
            />
          </div>

          <div className="thumbnail-strip">
            {product.images.map((image, index) => (
              <button
                key={index}
                className={
                  currentImage === index ? "thumbnail active" : "thumbnail"
                }
                onClick={() => setCurrentImage(index)}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>

          <div className="modal-content">
            <p className="modal-sku">{product.sku}</p>

            <h2>{product.name}</h2>

            <p className="modal-price">₹{product.price}</p>

            <p className="modal-description">{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
