import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

function Shop() {
  const products = useSelector((state) => state.products.products);

  return (
    <div className="products">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default Shop;