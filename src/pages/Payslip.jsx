import { useState } from "react";
import { useNavigate } from "react-router-dom";
import startech from "../assets/images/startech.avif";

function Payslip() {
    const navigate = useNavigate();
    const todayDate = new Date().toLocaleDateString();

    const [payslipData, setPayslipData] = useState({
        employeeName: "",
        employeeId: "",
        paidPay: "",
        lopDays: "",
        basicPay: "",
        incentive: "",
        incomeTax: ""
    });

    const handleChange = (e) => {
        setPayslipData({
            ...payslipData,
            [e.target.name]: e.target.value
        });
    };

    const isFormValid = Object.values(payslipData).every(
        value => value !== ""
    );

    const handleGeneratePayslip = () => {
        if (!isFormValid) return;

        navigate("/employee-payslip", {
            state: { payslipData }
        });
    };

    return (
        <div className="bg-success-subtle">
            <div className="container py-4">

                <h2 className="fw-bold text-center mb-3" style={{ color: "#551369" }}>
                    Employee Payslip
                </h2>

                <div className="border rounded-4 p-4 bg-white">
                    {/* Top Section */}
                    <div className="d-flex justify-content-between align-items-start mb-4">

                        {/* Left: Company Info */}
                        <div className="d-flex flex-column">
                            <img
                                src={startech}
                                alt="Star Tech"
                                style={{ width: "100px", height: "100px" }}
                                className="mb-2 rounded-circle"
                            />
                            <h3 className="fw-bold mb-1" style={{ color: "#551369" }}>Star Tech Solutions</h3>
                            <span className="text-muted">
                                No. 45, Tech Park Road,<br />
                                Bengaluru, Karnataka - 560001
                            </span>
                        </div>

                        {/* Right: Payslip Info */}
                        <div className="text-end">
                            <span className="fw-bold fs-5">Payslip</span>
                            <div className="text-muted">
                                Month: January 2026
                            </div>
                            <div className="text-muted">
                                Date: {todayDate}
                            </div>
                        </div>

                    </div>
                    <hr />

                    {/* Employee Summary */}
                    <h5 className="fw-bold mb-3" style={{ color: "#551369" }}>
                        Employee Pay Summary*
                    </h5>

                    <div className="row mb-3">
                        <div className="col-md-6">
                            <label>Employee Name</label>
                            <input
                                name="employeeName"
                                placeholder="Ex: Ramesh Kumar"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-md-6">
                            <label>Paid Pay</label>
                            <input
                                name="paidPay"
                                type="number"
                                placeholder="Ex: 25000"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="row mb-3">
                        <div className="col-md-6">
                            <label>Employee ID</label>
                            <input
                                name="employeeId"
                                placeholder="Ex: ST1023"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-md-6">
                            <label>Loss of Pay Days</label>
                            <input
                                name="lopDays"
                                type="number"
                                placeholder="Ex: 2"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <hr />

                    {/* Income Details */}
                    <h5 className="fw-bold mb-3" style={{ color: "#551369" }}>
                        Income Details*
                    </h5>

                    <div className="row mb-3">
                        <div className="col-md-4">
                            <label>Basic Pay</label>
                            <input
                                name="basicPay"
                                type="number"
                                placeholder="Ex: 20000"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-md-4">
                            <label>Incentive</label>
                            <input
                                name="incentive"
                                type="number"
                                placeholder="Ex: 3000"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-md-4">
                            <label>Income Tax</label>
                            <input
                                name="incomeTax"
                                type="number"
                                placeholder="Ex: 1500"
                                className="form-control"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button
                        className="btn text-white fw-bold px-5 py-2 text-center"
                        style={{ backgroundColor: "#551369" }}
                        disabled={!isFormValid}
                        onClick={handleGeneratePayslip}
                    >
                        Generate Payslip
                    </button>

                </div>
            </div>
        </div>
    );
}

export default Payslip;
