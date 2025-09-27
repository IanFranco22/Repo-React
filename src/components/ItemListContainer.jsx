import React from "react";
function ItemListContainer({ greeting }) {
  return (
    <div style={{ margin: "20px", textAlign: "center" }}>
      <h3>{greeting}</h3>
    </div>
  );
}

export default ItemListContainer;
