// Home page

import payrollimg from "../assets/images/payrollimg.avif"; 

function Home() {
    return (
        <div className="container mt-5">

            {/* ===== BANNER SECTION ===== */}
            <div className="row align-items-center mb-5">

                {/* Left: Image */}
                <div className="col-md-6 text-center mb-4 mb-md-0">
                    <img
                        src={payrollimg}
                        alt="Payslip Generator"
                        className="img-fluid"
                        style={{ maxHeight: "350px" }}
                    />
                </div>

                {/* Right: Content */}
                <div className="col-md-6">
                    <h1 className="fw-bold mb-3" style={{ color: "#551369" }}>
                        Welcome to Star Tech Solutions
                    </h1>

                    <p className="fs-5 text-muted mb-3">
                        A smart and reliable Payslip Generator designed to simplify
                        employee salary management and payroll processing.
                    </p>

                    <ul className="fs-6 text-muted mb-4">
                        <li>Quick payslip creation</li>
                        <li>Accurate salary calculations</li>
                        <li>Easy download & print options</li>
                    </ul>

                    <button
                        className="btn px-4 py-2 text-white"
                        style={{ backgroundColor: "#551369" }}
                    >
                        Generate Payslip
                    </button>
                </div>
            </div>

            {/* ===== FEATURES SECTION ===== */}
            <div className="text-center mb-4">
                <h2 className="fw-bold" style={{ color: "#551369" }}>
                    Payslip Generator Features
                </h2>
                <p className="text-muted fs-5">
                    Everything you need to manage payroll efficiently
                </p>
            </div>

            <div className="row text-center">

                {/* Feature 1 */}
                <div className="col-md-4 mb-4">
                    <div className="card h-100 shadow-sm border-0 p-4 rounded-4 bg-success-subtle">
                        <i
                            className="bi bi-calculator-fill fs-1 mb-3"
                            style={{ color: "#551369" }}
                        ></i>
                        <h5 className="fw-bold">Automated Calculations</h5>
                        <p className="text-muted">
                            Automatically calculates earnings, deductions, and net salary
                            with high accuracy.
                        </p>
                    </div>
                </div>

                {/* Feature 2 */}
                <div className="col-md-4 mb-4">
                    <div className="card h-100 shadow-sm border-0 p-4 rounded-4 bg-success-subtle">
                        <i
                            className="bi bi-file-earmark-text-fill fs-1 mb-3"
                            style={{ color: "#551369" }}
                        ></i>
                        <h5 className="fw-bold">Professional Payslips</h5>
                        <p className="text-muted">
                            Generate clean, professional payslips suitable for printing
                            and sharing.
                        </p>
                    </div>
                </div>

                {/* Feature 3 */}
                <div className="col-md-4 mb-4">
                    <div className="card h-100 shadow-sm border-0 p-4 rounded-4 bg-success-subtle">
                        <i
                            className="bi bi-download fs-1 mb-3"
                            style={{ color: "#551369" }}
                        ></i>
                        <h5 className="fw-bold">Download & Save</h5>
                        <p className="text-muted">
                            Download payslips in PDF format and store employee salary
                            records securely.
                        </p>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default Home;
