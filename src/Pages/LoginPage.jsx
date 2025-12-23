import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// import Cookies from "js-cookie";
import { loginUser } from "../api/auth";

const LoginPage = () => {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [modalMessage, setModalMessage] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = await loginUser(login, password);

            // Save token and role
            localStorage.setItem("api_token", data.api_token);
            localStorage.setItem("user_role", data.role);

            // SHOW TOKEN (console or alert)
            console.log("TOKEN:", data.api_token);


            // Redirect based on role
            if (data.role === "admin") {
                navigate("/admin-dashboard");
                alert("Welcome Admin" );
            } else {
                navigate("/user-dashboard");
                alert("Welcome User" );

            }
        } catch (err) {
            setModalMessage(err.message || "Login failed");
            setShowModal(true);
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-lg p-8 rounded-xl w-96"
            >
                <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>

                <input
                    type="text"
                    placeholder="Email or Username"
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                    className="w-full mb-4 px-3 py-2 border rounded-lg hover:text-blue-700"
                />

                <input
                    type="text"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full mb-4 px-3 py-2 border rounded-lg hover:text-blue-700"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 active:bg-blue-500 cursor-pointer active:text-black btn-press-anim"
                >
                    Login
                </button>
            </form>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50">
                    <div className="bg-white rounded-lg shadow-lg w-80 p-6 text-center">
                        <h3 className="text-xl font-semibold text-red-600 mb-2">Login Failed</h3>
                        <p className="text-gray-700 mb-4">{modalMessage}</p>
                        <button
                            onClick={() => setShowModal(false)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 btn-press-anim cursor-pointer"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LoginPage;
