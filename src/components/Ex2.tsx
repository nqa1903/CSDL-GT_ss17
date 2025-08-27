import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

export default function Ex2() {
  const [product, setProduct] = useState<Product>({
    id: 1,
    name: "Coca cola",
    price: 1000,
    quantity: 10,
  });

  return (
    <div>
      <h2>Thong tin san pham</h2>
      <p>id : {product.id}</p>
      <p>name : {product.name}</p>
      <p>quantity : {product.quantity}</p>
      <p>price : {product.price}</p>
    </div>
  );
}
