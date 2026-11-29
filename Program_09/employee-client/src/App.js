import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:5000/employees';

function App() {
  const [employees, setEmployees] = useState([]);
  const [employee, setEmployee] = useState({ firstName: '', lastName: '', email: '' });

  const fetchEmployees = async () => {
    const res = await axios.get(API);
    setEmployees(res.data);
  };

  useEffect(() => { fetchEmployees(); }, []);

  const saveEmployee = async () => {
    if (employee.id)
      await axios.put(`${API}/${employee.id}`, employee);
    else
      await axios.post(API, employee);

    setEmployee({ firstName: '', lastName: '', email: '' });
    fetchEmployees();
  };

  const deleteEmployee = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchEmployees();
  };

  return (
    <div className="container">
      <h2>Employees List</h2>

      <input placeholder="First Name" value={employee.firstName}
        onChange={e => setEmployee({...employee, firstName: e.target.value})} />

      <input placeholder="Last Name" value={employee.lastName}
        onChange={e => setEmployee({...employee, lastName: e.target.value})} />

      <input placeholder="Email" value={employee.email}
        onChange={e => setEmployee({...employee, email: e.target.value})} />

      <button onClick={saveEmployee}>Save</button>

      <table>
        <thead>
          <tr>
            <th>First Name</th><th>Last Name</th>
            <th>Email</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td>
                <button onClick={() => setEmployee(emp)}>Edit</button>
                <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;