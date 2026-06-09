import { useEffect, useState } from "react";
import API from "../services/api";

function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: ""
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addProduct = async (e) => {
    e.preventDefault();

    try {
      await API.post("/products", form);

      setForm({
        name: "",
        description: "",
        price: ""
      });

      fetchProducts();
      alert("Product Added");
    } catch (err) {
      console.log(err);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await API.delete(`/products/${id}`);

      fetchProducts();

      alert("Product Deleted");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">
        Admin Dashboard
      </h2>

      <div className="card p-4 shadow mb-4">
        <h4>Add Product</h4>

        <form onSubmit={addProduct}>
          <input
            type="text"
            placeholder="Product Name"
            className="form-control mb-3"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />

          <textarea
            placeholder="Description"
            className="form-control mb-3"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value
              })
            }
            required
          />

          <input
            type="number"
            placeholder="Price"
            className="form-control mb-3"
            value={form.price}
            onChange={(e) =>
              setForm({
                ...form,
                price: e.target.value
              })
            }
            required
          />

          <button
            type="submit"
            className="btn btn-success"
          >
            Add Product
          </button>
        </form>
      </div>

      <div className="row">
        {products.map((product) => (
          <div
            key={product._id}
            className="col-md-4 mb-3"
          >
            <div className="card shadow">
              <div className="card-body">
                <h5>{product.name}</h5>

                <p>{product.description}</p>

                <h4 className="text-success">
                  ₹{product.price}
                </h4>

                <button
                  className="btn btn-danger"
                  onClick={() =>
                    deleteProduct(product._id)
                  }
                >
                  Delete Product
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;