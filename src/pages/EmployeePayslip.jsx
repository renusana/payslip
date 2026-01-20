
import { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import startech from "../assets/images/startech.avif";


function EmployeePayslip() {
    const payslipRef = useRef();
    const location = useLocation();
    const navigate = useNavigate();
    const todayDate = new Date().toLocaleDateString();

    const { payslipData } = location.state || {};

    // Prevent direct URL access
    if (!payslipData) {
        navigate("/payslip");
        return null;
    }

    const grossEarnings =
        Number(payslipData.basicPay) + Number(payslipData.incentive);

    const totalDeduction =
        Number(payslipData.incomeTax);

    const netPay = grossEarnings - totalDeduction;

    const handlePrint = async () => {
        const element = payslipRef.current;

        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.autoPrint();

        window.open(pdf.output("bloburl"), "_blank");
    };

    const handleDownload = async () => {
        const element = payslipRef.current;

        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Payslip-${payslipData.employeeId}.pdf`);
    };

    const handleMail = () => {
        const subject = `Payslip - ${payslipData.employeeName}`;
        const body = `
Hello ${payslipData.employeeName},

Please find your payslip details below:

Employee ID: ${payslipData.employeeId}
Gross Earnings: ₹ ${grossEarnings}
Total Deduction: ₹ ${totalDeduction}
Net Pay: ₹ ${netPay}

Thank you,
Star Tech Solutions
`;

        window.location.href = `mailto:?subject=${encodeURIComponent(
            subject
        )}&body=${encodeURIComponent(body)}`;
    };


    return (
        <div className="container my-5">

            {/* ===== HEADER ACTIONS ===== */}
            <div className="text-center mb-4">
                <h2
                    className="fw-bold text-white d-inline-block px-5 py-3 rounded"
                    style={{ backgroundColor: "#551369" }}
                >
                    EMPLOYEE PAYSLIP
                </h2>
            </div>

            {/* ===== PAYSLIP CONTENT ===== */}
            <div
                className="border rounded-4 p-4 bg-success-subtle"
                ref={payslipRef}
            >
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

                {/* Employee Details */}
                <div className="row mb-3">
                    <div className="col-md-6">
                        <p><b>Employee Name:</b> {payslipData.employeeName}</p>
                        <p><b>Employee ID:</b> {payslipData.employeeId}</p>
                    </div>

                    <div className="col-md-6 text-md-end">
                        <p><b>Basic Pay:</b> ₹ {payslipData.basicPay}</p>
                        <p><b>Incentive:</b> ₹ {payslipData.incentive}</p>
                    </div>
                </div>

                <hr />

                {/* Earnings & Deductions */}
                <div className="row mb-3">
                    <div className="col-md-6">
                        <h6 className="fw-bold">Earnings</h6>
                        <p>Gross Earnings: ₹ {grossEarnings}</p>
                    </div>

                    <div className="col-md-6">
                        <h6 className="fw-bold">Deductions</h6>
                        <p>Income Tax: ₹ {payslipData.incomeTax}</p>
                    </div>
                </div>

                <hr />

                {/* Net Pay */}
                <div className="text-end">
                    <h5 className="fw-bold">
                        Net Pay: ₹ {netPay}
                    </h5>
                </div>
            </div>

            {/* ===== ACTION BUTTONS ===== */}
            <div className="mt-4 d-flex justify-content-center gap-3">
                <button
                    className="btn btn-success px-4"
                    onClick={handlePrint}
                >
                    Print PDF
                </button>

                <button
                    className="btn btn-primary px-4"
                    onClick={handleDownload}
                >
                    Download PDF
                </button>

                <button
                    className="btn btn-warning px-4"
                    onClick={handleMail}
                >
                    Send Mail
                </button>
            </div>

        </div>
    );

}

export default EmployeePayslip;
