import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login({ setToken, setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const baseUrl = import.meta.env.VITE_AUTH_SERVICE_URL;
      console.log("Auth URL:", baseUrl); // Add this for debugging
      const res = await axios.post(`${baseUrl}/auth/login`, {
        email,
        password,
      });
      console.log(res.data)
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      setToken(res.data.token);
      setRole(res.data.user.role);
      console.log(res.data);
      if (res.data.user.role === "admin") navigate("/admin");
      else if (res.data.user.role === "employee") navigate("/employee");
      else alert("Invalid role!");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
    setLoading(false);
  };

  return (
    <div className="container d-flex vh-100">
      <div className="row justify-content-center align-self-center w-100">
        <div className="col-md-4">
          <div className="card shadow-lg p-4 rounded-3">
            <h3 className="text-center mb-4">Employee Management System</h3>
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
