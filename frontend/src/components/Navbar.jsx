import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">
          E-Commerce Store
        </Link>

        <div>
          <Link
            className="btn btn-outline-light me-2"
            to="/login"
          >
            Login
          </Link>

          <Link
            className="btn btn-warning me-2"
            to="/cart"
          >
            Cart
          </Link>

          <button
            className="btn btn-danger"
            onClick={logout}
          >
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;