import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
  const [product, setProduct] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    const fetchProduct = new Promise((resolve) => {
      setTimeout(() => {
        resolve(products.find((prod) => prod.id === parseInt(itemId)));
      }, 1000);
    });

    fetchProduct.then((res) => setProduct(res));
  }, [itemId]);

  return (
    <div style={{ padding: "2rem" }}>
      {product ? <ItemDetail product={product} /> : <p>Cargando...</p>}
    </div>
  );
}

export default ItemDetailContainer;
