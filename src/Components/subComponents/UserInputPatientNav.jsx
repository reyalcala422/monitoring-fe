
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navigation } from "./Nav";



export function UserInputPatientNav() {

    const MenuIcon = () => (
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h20M4 12h20M4 18h20" />
        </svg>
    );

    const CloseIcon = () => (
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l16 16M22 6L6 22" />
        </svg>
    );
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("api_token");
        navigate("/login"); // redirect after logout
    };

    const goHome = () => {
        navigate("/user-input");
        setOpen(false);
    };

    const goAbout = () => {
        navigate("/update-patient");
        setOpen(false);
    };

    const goServices = () => {
        navigate("/admin-dashboard-view");
        setOpen(false);
    };

    const goContact = () => {
        navigate("/user-input");
        setOpen(false);
    };
    return (
        <div>
        
            <div className="w-full shadow-md fixed top-0 left-0 bg-white z-50">
                {/* NAVBAR */}
                <nav className="flex justify-between items-center p-4">
                    <h1 className="text-2xl font-bold cursor-pointer" onClick={goHome}>
                        MyApp
                    </h1>

                    {/* Desktop Menu */}
                    <ul className="hidden md:flex gap-6 text-lg">
                        <li className="cursor-pointer hover:text-blue-600 hover:font-bold " onClick={goHome}>
                            Home
                        </li>
                        <li className="cursor-pointer hover:text-blue-600 hover:font-bold " onClick={goAbout}>
                            About
                        </li>
                        <li className="cursor-pointer hover:text-blue-600 hover:font-bold " onClick={goServices}>
                            Services
                        </li>
                        <li className="cursor-pointer hover:text-blue-600 hover:font-bold " onClick={goContact}>
                            Contact
                        </li>

                        {/* LOGOUT BUTTON */}
                        <button
                            onClick={handleLogout}
                            className="btn-press-anim bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 cursor-pointer hover:font-bold"
                        >
                            Logout
                        </button>
                    </ul>

                    {/* MOBILE MENU BUTTON */}
                    <button className="md:hidden" onClick={() => setOpen(true)}>
                        <MenuIcon />
                    </button>
                </nav>

                {/* BACKDROP (CLICK OUTSIDE) */}
                {open && (
                    <div
                        className="fixed inset-0 bg-black opacity-65"
                        onClick={() => setOpen(false)}
                    ></div>
                )}

                {/* DRAWER */}
                <div
                    className={`fixed top-0 left-0 h-full w-64 bg-white shadow-md p-5 transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"
                        }`}
                >
                    {/* Drawer Header */}
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-xl font-semibold">Menu</h2>
                        <button onClick={() => setOpen(false)}>
                            <CloseIcon />
                        </button>
                    </div>

                    {/* Drawer Items */}
                    <ul className="flex flex-col gap-5 text-lg">
                        <li className="cursor-pointer hover:text-blue-600 " onClick={goHome}>
                            Home
                        </li>
                        <li className="cursor-pointer hover:text-blue-600 " onClick={goAbout}>
                            About
                        </li>
                        <li className="cursor-pointer hover:text-blue-600 " onClick={goServices}>
                            Services
                        </li>
                        <li className="cursor-pointer hover:text-blue-600 " onClick={goContact}>
                            Contact
                        </li>

                        {/* LOGOUT BUTTON IN DRAWER */}
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 mt-4 text-left"
                        >
                            Logout
                        </button>
                    </ul>
                </div>
            </div>
        </div>
    );
}