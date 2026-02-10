import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeService from '../EmployeeService.';

const EnrollmentForm = () => {
    const [formData, setFormData] = useState({ name: '', email: '', department: '', designation: '' });
    const navigate = useNavigate();

    const saveEmployee = (e) => {
        e.preventDefault();
        EmployeeService.createEmployee(formData).then(() => {
            navigate('/'); // Redirect to list after success
        });
    };

    return (
        <div className="row justify-content-center mt-5">
            <div className="col-md-6">
                <div className="card shadow border-0">
                    <div className="card-header bg-primary text-white py-3">
                        <h5 className="mb-0 text-center">Enroll New Employee</h5>
                    </div>
                    <div className="card-body p-4">
                        <form onSubmit={saveEmployee}>
                            <div className="mb-3">
                                <label className="form-label small fw-bold">Full Name</label>
                                <input type="text" name="name" className="form-control form-control-lg bg-light"
                                       placeholder="e.g. John Doe" value={formData.name}
                                       onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-bold">Email Address</label>
                                <input type="email" name="email" className="form-control form-control-lg bg-light"
                                       placeholder="john@company.com" value={formData.email}
                                       onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-bold">Department</label>
                                    <input type="text" className="form-control bg-light" value={formData.department}
                                           onChange={(e) => setFormData({...formData, department: e.target.value})} />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-bold">Designation</label>
                                    <input type="text" className="form-control bg-light" value={formData.designation}
                                           onChange={(e) => setFormData({...formData, designation: e.target.value})} />
                                </div>
                            </div>
                            <button type="submit" className="btn btn-primary btn-lg w-100 mt-3">Confirm Enrollment</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EnrollmentForm;