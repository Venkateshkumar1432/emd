import { useNavigate } from "react-router-dom";
function EmployeeDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.reload();
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <h2>Welcome Employee 👷‍♂️</h2>
      <p>This is the Employee Dashboard (placeholder).</p>
       <button className="btn btn-danger mt-3" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
export default EmployeeDashboard;
