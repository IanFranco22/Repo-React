import React, { useState } from "react";

function ItemDetail({ product }) {
  const [count, setCount] = useState(1);

  const increase = () => setCount(count + 1);
  const decrease = () => count > 1 && setCount(count - 1);

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "2rem", maxWidth: "400px" }}
    >
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>Precio: ${product.price}</p>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <button onClick={decrease}>-</button>
        <span>{count}</span>
        <button onClick={increase}>+</button>
      </div>
      <button style={{ marginTop: "1rem" }}>Agregar al carrito</button>
    </div>
  );
}

export default ItemDetail;
