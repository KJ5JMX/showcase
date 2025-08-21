function ProductCard({ product }) {
  return (
    <div style={cardStyle}>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p><strong>Origin:</strong> {product.origin}</p>
      <p><strong>Price:</strong> ${product.price}</p>
    </div>
  );
}

const cardStyle = {
  border: "1px solid #333",
  borderRadius: "10px",
  padding: "1rem",
  background: "#1e1e1e",
  width: "250px",
  boxShadow: "0 2px 6px rgba(0, 0, 0, 0.4)"
};

export default ProductCard;