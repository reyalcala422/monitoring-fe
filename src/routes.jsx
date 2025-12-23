import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Cookies from "js-cookie";


import { AdminPage } from "./Pages/Login/AdminPage";
import { UserPage } from "./Pages/Login/UserPage";
import LoginPage from "./Pages/LoginPage";
import { HomePage } from "./Pages/MainPages/Home";
import { Navigation } from "./Components/subComponents/Nav";
import { User } from "lucide-react";
import { UserInput } from "./Components/Forms/UserInput";
import { ViewUpdatePatient } from "./Components/Forms/ViewUpdatePatient";
import { PatientView } from "./Components/subComponents/PatientView/PatientView";

const ProtectedRoute = ({ children, role }) => {
    const token = localStorage.getItem("api_token");
    const userRole = localStorage.getItem("user_role");

    if (!token) return <Navigate to="/" />;
    if (role && userRole !== role) return <Navigate to="/" />;

    return children;
};
export function AppRoutes() {
    return (
        <Router>

            <Routes>
                <Route path="/nav" element={<Navigation />} />
                <Route path="/user-input" element={<UserInput />} />
                <Route path="/update-patient" element={<ViewUpdatePatient />} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/" element={<LoginPage />} />
                <Route path="/login" element={<LoginPage />} />



                <Route path="/admin-dashboard-view" element={<ProtectedRoute role="admin">
                    <AdminPage />
                </ProtectedRoute>} />
                <Route path="/admin-patient-view" element={<ProtectedRoute role="admin">
                    <PatientView />
                </ProtectedRoute>} />
                <Route path="/admin-input-patient" element={<ProtectedRoute role="admin">
                    <UserInput />
                </ProtectedRoute>} />

            


                <Route path="/user-dashboard" element={<ProtectedRoute role="user">
                    <UserPage />
                </ProtectedRoute>} />
                <Route path="/admin-dashboard" element={<ProtectedRoute role="admin">
                    <AdminPage />
                </ProtectedRoute>} />


            </Routes>
        </Router>

    )
}