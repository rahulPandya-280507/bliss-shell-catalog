import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { getProducts } from "./services/products";
import ProductModal from "./components/ProductModal";

import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const wallClocks = products.filter(
    (product) => product.category === "wall clock",
  );

  const anchorKeyHolders = products.filter(
    (product) => product.category === "anchor key holder",
  );

  // const tissueHolders = products.filter(
  //   (product) => product.category === "tissue holder",
  // );
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div className="app">
      <Navbar />
      <div className="category-nav">
        <button className="category-button active">Wall Clocks</button>

        <button className="category-button">Anchor Key Holders</button>

        <button className="category-button">Tissue Holders</button>
      </div>
      <main className="catalog-section">
        <h2 className="catalog-title">Wall Clocks</h2>

        <div className="product-grid">
          {wallClocks.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={setSelectedProduct}
            />
          ))}
        </div>
        <h2 className="catalog-title">Anchor Key Holders</h2>

        <div className="product-grid">
          {anchorKeyHolders.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={setSelectedProduct}
            />
          ))}
        </div>
      </main>
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}

export default App;
