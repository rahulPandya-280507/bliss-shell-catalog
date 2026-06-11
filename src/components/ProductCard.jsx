import "./ProductCard.css";

function ProductCard({ product, onClick }) {
  return (
    <article className="product-card" onClick={() => onClick(product)}>
      <div className="product-image-wrapper">
        <img
          src={product.images[0]}
          alt={product.name}
          className="product-image"
        />
      </div>

      <div className="product-info">
        <p className="product-sku">{product.sku}</p>

        <h2 className="product-name">{product.name}</h2>

        <p className="product-price">₹{product.price}</p>
      </div>
    </article>
  );
}

export default ProductCard;
