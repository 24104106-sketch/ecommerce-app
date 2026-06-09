import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    console.log("Register clicked");
    console.log(form);

    try {
      const res = await API.post("/auth/register", form);

      console.log(res.data);

      alert("Registration Successful");

      navigate("/login");
    } catch (err) {
      console.error(err);

      if (err.response) {
        alert(err.response.data.message || "Registration Failed");
      } else {
        alert("Cannot connect to backend server");
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="col-md-5 mx-auto">
        <div className="card shadow p-4">
          <h2 className="mb-3 text-center">Register</h2>

          <form onSubmit={handleRegister}>
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              className="form-control mb-3"
              value={form.name}
              onChange={handleChange}
              required
            />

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
              className="btn btn-success w-100"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;