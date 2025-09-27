import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data";
import ItemList from "./ItemList";

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    // simulación de "fetch" con Promise y retardo
    const fetchProducts = new Promise((resolve) => {
      setTimeout(() => {
        if (categoryId) {
          resolve(products.filter((prod) => prod.category === categoryId));
        } else {
          resolve(products);
        }
      }, 1000);
    });

    fetchProducts.then((res) => setItems(res));
  }, [categoryId]);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>{greeting}</h2>
      <ItemList items={items} />
    </div>
  );
}

export default ItemListContainer;
