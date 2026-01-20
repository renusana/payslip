// Login page

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import startech from "../assets/images/startech.avif";
import loginimg from "../assets/images/loginimg.avif";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        const correctEmail = "renusana525@gmail.com";
        const correctPassword = "12345";

        if (email === correctEmail && password === correctPassword) {
            navigate("/home");   // Navigate to Home page
        } else {
            alert("Incorrect email or password");
        }
    };

    return (
        <div className="container-fluid vh-100">
            {/* HEADER */}
            <div className="text-center p-2">
                <img src={startech} alt="Star Tech Solutions" className="mt-3 rounded-circle" width="100" height="90" />
                <h2 className="mt-2 fw-bold" style={{ color: "#551369" }}>
                    STAR TECH SOLUTIONS
                </h2>
                <p className="fs-5" style={{ color: "#551369" }}>
                    - Payslip Generator -
                </p>
            </div>

            {/* MAIN */}
            <div className="container d-flex align-items-center">
                <div className="row w-100 justify-content-between align-items-center">

                    {/* LOGIN FORM */}
                    <div className="col-md-5">
                        <div className="card shadow-lg p-5 border-0 rounded-4 bg-success-subtle">

                            <h3 className="text-center mb-2 fw-semibold" style={{ color: "#551369" }}>
                                Hello, Welcome Back!
                            </h3>
                            <p className="text-center fw-semibold" style={{ color: "#551369" }}>
                                Login to continue
                            </p>

                            <form onSubmit={handleLogin}>
                                <div className="mb-3 input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-person-fill"></i>
                                    </span>
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="renusana525@gmail.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-3 input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-lock-fill"></i>
                                    </span>
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="12345"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn w-100 py-2 fs-5"
                                    style={{ backgroundColor: "#551369", color: "white" }}
                                >
                                    Login
                                </button>
                            </form>

                        </div>
                    </div>

                    {/* IMAGE */}
                    <div className="col-md-6 d-none d-md-flex justify-content-end">
                        <img
                            src={loginimg}
                            alt="Login Illustration"
                            className="img-fluid"
                            style={{ maxHeight: "460px", maxWidth: "500px" }}
                        />
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Login;
