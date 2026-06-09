function ProductCard({ product, addToCart }) {
  return (
    <div className="card shadow h-100">
      <div className="card-body">
        <h5>{product.name}</h5>

        <p>{product.description}</p>

        <h4>₹{product.price}</h4>

        <button
          className="btn btn-primary w-100"
          onClick={() => {
            console.log("Clicked", product);
            addToCart(product);
            alert("Product Added To Cart");
          }}
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;