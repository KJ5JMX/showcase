import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav
      style={{
        backgroundColor: "#111", // darker black/navy
        padding: "1rem",
        borderRadius: "8px",
        marginBottom: "2rem",
      }}
    >
      <ul
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "2rem",
          listStyle: "none",
          padding: 0,
          margin: 0,
        }}
      >
        <li>
          <Link
            to="/"
            style={{ color: "#0f0", textDecoration: "none", fontWeight: "bold" }}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/shop"
            style={{ color: "#0f0", textDecoration: "none", fontWeight: "bold" }}
          >
            Shop
          </Link>
        </li>
        <li>
          <Link
            to="/admin"
            style={{ color: "#0f0", textDecoration: "none", fontWeight: "bold" }}
          >
            Admin Portal
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;