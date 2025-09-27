import React from "react";
import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "1rem",
        backgroundColor: "#eee",
      }}
    >
      <h2>
        <Link to="/">Mi Tienda</Link>
      </h2>
      <div>
        <Link to="/">Inicio</Link> |{" "}
        <Link to="/category/tecnologia">Tecnología</Link> |{" "}
        <Link to="/category/ropa">Ropa</Link>
      </div>
      <CartWidget />
    </nav>
  );
}

export default NavBar;
