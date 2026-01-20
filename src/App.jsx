// To render the all pages and components payslip Generator

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Payslip from "./pages/Payslip";
import EmployeePayslip from "./pages/EmployeePayslip";
import "./App.css";


function App() {
    return (
        <BrowserRouter>

            <Routes>
                {/* Login page (NO navbar) */}
                <Route path="/" element={<Login />} />

                {/* Pages WITH navbar */}
                <Route
                    path="/home"
                    element={
                        <>
                            <Navbar />
                            <Home />
                        </>
                    }
                />

                <Route
                    path="/payslip"
                    element={
                        <>
                            <Navbar />
                            <Payslip />
                        </>
                    }
                />

                {/* Employee Payslip Preview / Generate Page */}
                <Route
                    path="/employee-payslip"
                    element={
                        <>
                            <Navbar />
                            <EmployeePayslip />
                        </>
                    }
                />
            </Routes>

        </BrowserRouter>
    );
}

export default App;
