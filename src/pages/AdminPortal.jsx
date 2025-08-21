import { useState, useEffect } from "react";
import PriceUpdater from "../components/PriceUpdater";

function AdminPortal() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    origin: "",
    price: ""
  });

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then((r) => r.json())
      .then(setProducts);
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? parseFloat(value) : value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    fetch("http://localhost:3001/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    })
      .then((r) => r.json())
      .then((newProduct) => {
        setFormData({
          name: "",
          description: "",
          origin: "",
          price: ""
        });
        setProducts((prev) => [...prev, newProduct]);
      });
  }

return (
  <div className="admin-container">
    <h2>Admin Portal</h2>

    <div className="admin-split">
      {/* LEFT: Form */}
      <form onSubmit={handleSubmit} className="admin-form">
        <label>
          Name:<br />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </label><br />

        <label>
          Description:<br />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </label><br />

        <label>
          Origin:<br />
          <input
            type="text"
            name="origin"
            value={formData.origin}
            onChange={handleChange}
          />
        </label><br />

        <label>
          Price:<br />
          <input
            type="number"
            name="price"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
          />
        </label><br />

        <button type="submit">Add Product</button>
      </form>

      {/* RIGHT: Product List */}
      <div className="price-updater">
        <h3>Update Product Price</h3>
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <strong>{product.name}</strong> – ${product.price}
              <PriceUpdater id={product.id} currentPrice={product.price} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);
}

export default AdminPortal;