import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

function Home() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    API.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-4">

      <h2 className="mb-4">
        Product Catalog
      </h2>

      <div className="row">

        {products.map((product) => (
          <div
            className="col-md-4 mb-4"
            key={product._id}
          >
            <ProductCard
              product={product}
              addToCart={addToCart}
            />
          </div>
        ))}

      </div>

    </div>
  );
}

export default Home;