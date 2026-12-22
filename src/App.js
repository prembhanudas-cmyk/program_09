
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "http://localhost:5000/employees";

function App() {
  const [employees, setEmployees] = useState([]);
  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: ""
  });

  const [editId, setEditId] = useState(null);

  // READ EMPLOYEES
  const fetchEmployees = async () => {
    const res = await axios.get(API_URL);
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // CREATE AND UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API_URL}/${editId}`, employee);
    } else {
      await axios.post(API_URL, employee);
    }

    setEmployee({
      firstName: "",
      lastName: "",
      email: ""
    });

    setEditId(null);
    fetchEmployees();
  };

  // EDIT EMPLOYEE
  const handleEdit = (emp) => {
    setEmployee({
      firstName: emp.firstName,
      lastName: emp.lastName,
      email: emp.email
    });

    setEditId(emp.id);
  };

  // DELETE EMPLOYEE
  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchEmployees();
  };

  return (
    <div>
      <h2>Employee Management System</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="First Name"
          value={employee.firstName}
          onChange={(e) =>
            setEmployee({...employee, firstName: e.target.value})
          }
          required
        />

        <input
          placeholder="Last Name"
          value={employee.lastName}
          onChange={(e) =>
            setEmployee({...employee, lastName: e.target.value})
          }
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={employee.email}
          onChange={(e) =>
            setEmployee({...employee, email: e.target.value})
          }
          required
        />

        <button type="submit">
          {editId ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      <h3>Employees List</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>S/N</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp, index) => (
            <tr key={emp.id}>
              <td>{index + 1}</td>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>

              <td>
                <button onClick={() => handleEdit(emp)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(emp.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
//npx create-react-app program9
//cd program9
//npm install axios
//npm install json-server
//terminal 01 : npx json-server --watch db.json --port 5000  
//(db.son should be outside the src)
//terminal02 : npm start
