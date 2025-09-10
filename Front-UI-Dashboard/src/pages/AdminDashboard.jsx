import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("employees");

  // ------------------ Employee State ------------------
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    position: "",
    userId: "",
  });
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // ------------------ Payroll State ------------------
  const [payrolls, setPayrolls] = useState([]);
  const [payrollForm, setPayrollForm] = useState({
    employeeId: "",
    basic: "",
    allowances: "",
    deductions: ""
  });

  // ------------------ Fetch Employees ------------------
  const fetchEmployees = async () => {
    try {
      const VITE_EMPLOYEE_SERVICE_URL = import.meta.env.VITE_EMPLOYEE_SERVICE_URL;
      const res = await axios.get(`${VITE_EMPLOYEE_SERVICE_URL}/employees/`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      console.log(res.data);
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching employees");
    }
  };

  // ------------------ Fetch Payrolls ------------------
  const fetchPayrolls = async () => {
    try {
      const VITE_PAYROLL_SERVICE_URL = import.meta.env.VITE_PAYROLL_SERVICE_URL;
      const res = await axios.get(`${VITE_PAYROLL_SERVICE_URL}/payroll/payout-all`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setPayrolls(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching payrolls");
    }
  };

  useEffect(() => {
    fetchEmployees();
    fetchPayrolls();
  }, []);

  // ------------------ Employee Handlers ------------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const VITE_EMPLOYEE_SERVICE_URL = import.meta.env.VITE_EMPLOYEE_SERVICE_URL;
      await axios.post(`${VITE_EMPLOYEE_SERVICE_URL}/employees/`, form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
        position: "",
        userId: "",
      });
      fetchEmployees();
      alert("✅ Employee created successfully");
    } catch (err) {
      console.error(err);
      alert("❌ Error creating employee");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const VITE_EMPLOYEE_SERVICE_URL = import.meta.env.VITE_EMPLOYEE_SERVICE_URL;
      await axios.put(
        `${VITE_EMPLOYEE_SERVICE_URL}/employees/${selectedEmployee.id}`,
        selectedEmployee,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setSelectedEmployee(null);
      fetchEmployees();
      alert("✅ Employee updated successfully");
    } catch (err) {
      console.error(err);
      alert("❌ Error updating employee");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("⚠️ Are you sure you want to delete this employee?"))
      return;
    try {
      const VITE_EMPLOYEE_SERVICE_URL = import.meta.env.VITE_EMPLOYEE_SERVICE_URL;
      await axios.delete(`${VITE_EMPLOYEE_SERVICE_URL}/employees/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      alert("✅ Employee deleted successfully");
      fetchEmployees();
    } catch (err) {
      console.error(err);
      alert("❌ Error deleting employee");
    }
  };

  // ------------------ Payroll Handlers ------------------
  const handlePayrollChange = (e) => {
    setPayrollForm({ ...payrollForm, [e.target.name]: e.target.value });
  };

  const handleCreatePayroll = async (e) => {
    e.preventDefault();
    try {
      const VITE_PAYROLL_SERVICE_URL = import.meta.env.VITE_PAYROLL_SERVICE_URL;
      await axios.post(`${VITE_PAYROLL_SERVICE_URL}/payroll/generate`, payrollForm, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setPayrollForm({ employeeId: "", month: "", year: "", salary: "" });
      fetchPayrolls();
      alert("✅ Payroll generated successfully");
    } catch (err) {
      console.error(err);
      alert("❌ Error creating payroll");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.reload();
    navigate("/");
  };

  // =====================================================
  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">👨‍💼 Admin Dashboard</h2>

      {/* ✅ Tabs Navigation */}
      <ul className="nav nav-tabs mb-3">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "employees" ? "active" : ""}`}
            onClick={() => setActiveTab("employees")}
          >
            Employee Management
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "payroll" ? "active" : ""}`}
            onClick={() => setActiveTab("payroll")}
          >
            Payroll Management
          </button>
        </li>
      </ul>

      {/* ================= EMPLOYEE MANAGEMENT ================= */}
      {activeTab === "employees" && (
        <div className="row">
          {/* Create Employee Form */}
          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <h5 className="mb-3">➕ Add New Employee</h5>
              <form onSubmit={handleCreate}>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  className="form-control mb-2"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  className="form-control mb-2"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="form-control mb-2"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="department"
                  placeholder="Department"
                  className="form-control mb-2"
                  value={form.department}
                  onChange={handleChange}
                />
                <input
                  type="text"
                  name="position"
                  placeholder="Position"
                  className="form-control mb-2"
                  value={form.position}
                  onChange={handleChange}
                />
                <input
                  type="text"
                  name="userId"
                  placeholder="User ID"
                  className="form-control mb-2"
                  value={form.userId}
                  onChange={handleChange}
                  required
                />
                <button className="btn btn-success w-100">
                  Create Employee
                </button>
              </form>
            </div>
          </div>

          {/* Employee List */}
          <div className="col-md-8">
            <div className="card p-3 shadow-sm">
              <h5 className="mb-3">📋 Employee List</h5>
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Position</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.length > 0 ? (
                    employees.map((emp) => (
                      <tr key={emp.id}>
                        <td>
                          {emp.firstName} {emp.lastName}
                        </td>
                        <td>{emp.email}</td>
                        <td>{emp.department}</td>
                        <td>{emp.position}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-primary me-2"
                            onClick={() => setSelectedEmployee(emp)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(emp.id)}
                          >
                            🗑 Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">
                        No employees found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {/* Edit Modal */}
              {selectedEmployee && (
                <div className="modal show d-block" tabIndex="-1">
                  <div className="modal-dialog">
                    <div className="modal-content">
                      <form onSubmit={handleUpdate}>
                        <div className="modal-header">
                          <h5 className="modal-title">✏️ Edit Employee</h5>
                          <button
                            type="button"
                            className="btn-close"
                            onClick={() => setSelectedEmployee(null)}
                          ></button>
                        </div>
                        <div className="modal-body">
                          <input
                            type="text"
                            className="form-control mb-2"
                            value={selectedEmployee.firstName}
                            onChange={(e) =>
                              setSelectedEmployee({
                                ...selectedEmployee,
                                firstName: e.target.value,
                              })
                            }
                            required
                          />
                          <input
                            type="text"
                            className="form-control mb-2"
                            value={selectedEmployee.lastName}
                            onChange={(e) =>
                              setSelectedEmployee({
                                ...selectedEmployee,
                                lastName: e.target.value,
                              })
                            }
                            required
                          />
                          <input
                            type="email"
                            className="form-control mb-2"
                            value={selectedEmployee.email}
                            onChange={(e) =>
                              setSelectedEmployee({
                                ...selectedEmployee,
                                email: e.target.value,
                              })
                            }
                            required
                          />
                          <input
                            type="text"
                            className="form-control mb-2"
                            value={selectedEmployee.department}
                            onChange={(e) =>
                              setSelectedEmployee({
                                ...selectedEmployee,
                                department: e.target.value,
                              })
                            }
                          />
                          <input
                            type="text"
                            className="form-control mb-2"
                            value={selectedEmployee.position}
                            onChange={(e) =>
                              setSelectedEmployee({
                                ...selectedEmployee,
                                position: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="modal-footer">
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => setSelectedEmployee(null)}
                          >
                            Close
                          </button>
                          <button type="submit" className="btn btn-primary">
                            Save Changes
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= PAYROLL MANAGEMENT ================= */}
      {activeTab === "payroll" && (
        <div className="row">
          {/* Create Payroll Form */}
          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <h5 className="mb-3">➕ Generate Payroll</h5>
              <form onSubmit={handleCreatePayroll}>
                <select
                  name="employeeId"
                  className="form-control mb-2"
                  value={payrollForm.employeeId}
                  onChange={handlePayrollChange}
                  required
                >
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.firstName} {emp.lastName}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  name="month"
                  placeholder="Month (e.g. January)"
                  className="form-control mb-2"
                  value={payrollForm.month}
                  onChange={handlePayrollChange}
                  required
                />
                <input
                  type="number"
                  name="year"
                  placeholder="Year (e.g. 2025)"
                  className="form-control mb-2"
                  value={payrollForm.year}
                  onChange={handlePayrollChange}
                  required
                />
                <input
                  type="number"
                  name="salary"
                  placeholder="Salary"
                  className="form-control mb-2"
                  value={payrollForm.salary}
                  onChange={handlePayrollChange}
                  required
                />
                <button className="btn btn-success w-100">
                  Generate Payroll
                </button>
              </form>
            </div>
          </div>

          {/* Payroll List */}
          <div className="col-md-8">
            <div className="card p-3 shadow-sm">
              <h5 className="mb-3">📑 Payroll Records</h5>
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>Employee</th>
                    <th>Month</th>
                    <th>Year</th>
                    <th>Salary</th>
                  </tr>
                </thead>
                <tbody>
                  {payrolls.length > 0 ? (
                    payrolls.map((pr) => (
                      <tr key={pr.id}>
                        <td>{pr.employee?.firstName} {pr.employee?.lastName}</td>
                        <td>{pr.month}</td>
                        <td>{pr.year}</td>
                        <td>₹{pr.salary}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">
                        No payroll records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <div className="text-center mt-4">
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;
