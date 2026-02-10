import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top">
            <div className="container">
                <Link className="navbar-brand fw-bold text-uppercase border-end pe-3" to="/">
                    <span className="text-primary">EMS</span> Pro
                </Link>
                <div className="navbar-nav ms-auto">
                    <Link className={`nav-link px-3 ${location.pathname === '/' ? 'active text-primary' : ''}`} to="/">
                        Employee List
                    </Link>
                    <Link className={`nav-link px-3 ${location.pathname === '/enroll' ? 'active text-primary' : ''}`} to="/enroll">
                        New Enrollment
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;