import { useState } from "react";

function PriceUpdater({ id, currentPrice }) {
  const [price, setPrice] = useState(currentPrice);

  function handleSubmit(e) {
    e.preventDefault();

    fetch(`http://localhost:3001/products/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ price: parseFloat(price) })
    })
      .then((r) => r.json())
      .then((updated) => {
        console.log("Updated:", updated);
      });
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "inline", marginLeft: "1rem" }}>
      <input
        type="number"
        step="0.01"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        style={{ width: "80px" }}
      />
      <button type="submit">Update</button>
    </form>
  );
}

export default PriceUpdater;