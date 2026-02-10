import React, { useState, useEffect } from 'react';
import EmployeeService from '../EmployeeService.'; // Fixed the double dot

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = () => {
        EmployeeService.getAllEmployees().then((res) => setEmployees(res.data));
    };

    const deleteEmployee = (id) => {
        if(window.confirm("Are you sure you want to delete this employee?")) {
            EmployeeService.deleteEmployee(id).then(() => fetchEmployees());
        }
    };

    return (
        <> {/* Added Fragment to wrap multiple elements */}
            <div className="d-flex justify-content-between align-items-center mt-5 mb-4">
                <h2 className="fw-bold">Employee Directory</h2>
                <span className="badge bg-primary rounded-pill">{employees.length} Total</span>
            </div>

            <div className="card border-0 shadow-sm">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light text-secondary text-uppercase small fw-bold">
                            <tr>
                                <th className="px-4 py-3">Employee</th>
                                <th className="py-3">Contact</th>
                                <th className="py-3">Department</th>
                                <th className="py-3">Role</th>
                                <th className="py-3 text-end px-4">Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {employees.map(emp => (
                                <tr key={emp.id}>
                                    <td className="px-4">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar-sm bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center me-3"
                                                 style={{width: '40px', height: '40px', fontWeight: 'bold'}}>
                                                {emp.name.charAt(0)}
                                            </div>
                                            <span className="fw-semibold text-dark">{emp.name}</span>
                                        </div>
                                    </td>
                                    <td><span className="text-muted small">{emp.email}</span></td>
                                    <td>
                                            <span className="badge bg-info-subtle text-info border border-info-subtle px-3 py-2">
                                                {emp.department || 'N/A'}
                                            </span>
                                    </td>
                                    <td className="text-secondary">{emp.designation || 'N/A'}</td>
                                    <td className="text-end px-4">
                                        <button
                                            onClick={() => deleteEmployee(emp.id)}
                                            className="btn btn-outline-danger btn-sm border-0 shadow-none"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        {employees.length === 0 && (
                            <div className="text-center py-5">
                                <p className="text-muted">No employees found in the system.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default EmployeeList;