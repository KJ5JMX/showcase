import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Shop() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then((r) => r.json())
      .then(setProducts);
  }, []);

  const filteredProducts = products.filter((product) => {
    const target = `${product.name} ${product.origin}`.toLowerCase();
    return target.includes(searchTerm.toLowerCase());
  });

return (
  <div>
    <h2>Shop Page</h2>

    <div className="search-bar-container">
      <input
        type="text"
        placeholder="Search by name or origin..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
    </div>

    <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </div>
);
}

export default Shop;