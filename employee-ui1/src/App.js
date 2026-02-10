import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import EmployeeList from './components/EmployeeList';
import EnrollmentForm from './components/EnrollmentForm';

function App() {
  return (
      <Router>
        <Navbar />
        <div className="container mt-4">
          <Routes>
            {/* Default page shows the Table */}
            <Route path="/" element={<EmployeeList />} />

            {/* Enrollment page shows the Form */}
            <Route path="/enroll" element={<EnrollmentForm />} />
          </Routes>
        </div>
      </Router>
  );
}

export default App;