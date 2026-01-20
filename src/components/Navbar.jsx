// Navigate the route path all pages

// Navbar.jsx

import { NavLink, useNavigate } from "react-router-dom";
import startech from "../assets/images/startech.avif";
import "./Navbar.css";

function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate("/"); // back to Login page
    };

    return (
        <nav
            className="navbar navbar-expand-lg navbar-dark px-4"
            style={{ backgroundColor: "#551369" }}
        >
            <div className="container-fluid align-items-center">

                {/* Left: Logo & Title */}
                <NavLink
                    className="navbar-brand d-flex align-items-center gap-2"
                    to="/home"
                >
                    <img
                        src={startech}
                        alt="Star Tech Solutions"
                        width="50"
                        height="50"
                        className="rounded-circle"
                    />
                    <div className="lh-sm">
                        <div className="fw-bold">STAR TECH SOLUTIONS</div>
                        <small className="text-light">- Payslip Generator -</small>
                    </div>
                </NavLink>

                {/* Center Menu */}
                <div className="collapse navbar-collapse justify-content-center">
                    <ul className="navbar-nav align-items-center gap-4 fs-5">
                        <li className="nav-item">
                            <NavLink
                                className="nav-link fw-semibold text-white py-0"
                                to="/home"
                            >
                                Home
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                className="nav-link fw-semibold text-white py-0"
                                to="/payslip"
                            >
                                Payslip Generator
                            </NavLink>
                        </li>
                    </ul>
                </div>

                {/* Right: Logout */}
                <div className="d-flex align-items-center">
                    <button
                        className="btn btn-outline-light"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;
