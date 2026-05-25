import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";


function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const products = useSelector((state) => state.products.products);

  return (
    <div>
      {/* HERO SECTION */}

      <div className="hero">
        <div className="hero-left">
          <h1>Sports E-commerce Store</h1>

          <p>Buy premium sports products with amazing deals</p>

          <button onClick={() => navigate("/shop")}>Shop Now</button>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1622279457486-62dcc4a431d6"
            alt="Hero Image"
          />
        </div>
      </div>

      {/*PRODUCTS */}

      <div className="featured-section">
        <h2>Products</h2>

        <div className="products">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>

              <p>₹ {product.price}</p>

              <button onClick={() => dispatch(addToCart(product))}>
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
