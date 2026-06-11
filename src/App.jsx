import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { getProducts } from "./services/products";
import ProductModal from "./components/ProductModal";

import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div className="app">
      <Navbar />
      <div className="category-nav">
        <button className="category-button active">Wall Clocks</button>

        <button className="category-button">Mirrors</button>

        <button className="category-button">Tissue Holders</button>
      </div>
      <main className="catalog-section">
        <h2 className="catalog-title">Wall Clocks</h2>

        <div className="product-grid">
          {products.map((product) => (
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
