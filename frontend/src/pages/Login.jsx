import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    console.log("Login Form:", form);

    try {
      const res = await API.post("/auth/login", form);

      console.log("Response:", res.data);

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      navigate("/");
    } catch (err) {
      console.error("Login Error:", err);

      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Cannot connect to backend server");
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="col-md-5 mx-auto">
        <div className="card shadow p-4">
          <h2 className="mb-3 text-center">Login</h2>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              className="form-control mb-3"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              className="form-control mb-3"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              className="btn btn-dark w-100"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;