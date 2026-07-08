import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#1976d2",
        padding: "15px",
        display: "flex",
        gap: "20px",
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        Books
      </Link>

      <Link to="/users" style={{ color: "white", textDecoration: "none" }}>
        Users
      </Link>

      <Link to="/libraries" style={{ color: "white", textDecoration: "none" }}>
        Libraries
      </Link>

      <Link to="/borrows" style={{ color: "white", textDecoration: "none" }}>
        Borrows
      </Link>
    </nav>
  );
}

export default Navbar;