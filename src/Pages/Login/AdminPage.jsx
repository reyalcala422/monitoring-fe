
import { useNavigate } from "react-router-dom";


import React, { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { Navigation } from "../../Components/subComponents/Nav";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A020F0"];

export function AdminPage() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("api_token");
        localStorage.removeItem("user_role");
        navigate("/");
    };

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filteredData, setFilteredData] = useState([]);

    const [search, setSearch] = useState("");
    const [openUser, setOpenUser] = useState(null); // accordion toggle


    const [overAllTotalPatient, setOverAllTotalPatient] = useState(0);
    const [count, setCount] = useState(0)



    // useEffect(() => {
    //     axiosClient
    //         .get("/report/patients") // <-- your API endpoint
    //         .then((res) => {
    //             setData(res.data.report);
    //             setLoading(false);
    //         })
    //         .catch((err) => {
    //             console.error(err);
    //             setLoading(false);
    //         });
    // }, []);


    useEffect(() => {
        fetchData();
        fetchUserReport();
    }, []);


    const fetchUserReport = async () => {
        try {
            const response = await axiosClient.get("/report/patients");
            setOverAllTotalPatient(response.data.report);
            setCount(response.data.report.length);
            if (response.data.report.length > 0) {
                setOverAllTotalPatient(response.data.report[0].overall_total_patients);
            } else {
                setOverAllTotalPatient(0);
            }

        } catch (error) {
            console.error("Error fetching report:", error);
        }
    }
    const fetchData = () => {
        axiosClient
            .get("/report/patients")
            .then((res) => {
                setData(res.data.report);
                setFilteredData(res.data.report);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    };
    const handleSearch = (e) => {
        const value = e.target.value.toLowerCase();
        setSearch(value);

        const filtered = data.filter(
            (user) =>
                user.user.name.toLowerCase().includes(value) ||
                user.user.email.toLowerCase().includes(value)
        );
        setFilteredData(filtered);
    };
    const toggleAccordion = (id) => {
        setOpenUser(openUser === id ? null : id);
    };
    if (loading) return <div className="text-center mt-10">Loading...</div>;
    return (
        <div className="p-6">

            <Navigation />


            {/* Search Bar */}
            <div className="mb-6 flex justify-center mt-16 p-2 h-16">
                <input
                    type="text"
                    placeholder="Search users by name or email..."
                    value={search}
                    onChange={handleSearch}
                    className="border rounded-lg px-4 py-2 w-full md:w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* <button
                onClick={handleLogout}
                className="mt-6 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
                Logout
            </button> */}

            {/* Users Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredData.map((userData, index) => {
                    const pieData = [
                        { name: userData.user.name, value: parseFloat(userData.overall_percentage) },
                        { name: "Others", value: 100 - parseFloat(userData.overall_percentage) },
                    ];

                    const isOpen = openUser === userData.user.id;

                    return (

                        <div
                            key={userData.user.id}
                            className="bg-white shadow-lg rounded-2xl p-6"
                        >
                            {/* Header */}
                            <div
                                className="cursor-pointer flex justify-between items-center"
                                onClick={() => toggleAccordion(userData.user.id)}
                            >
                                <div>
                                    <h2 className="text-xl font-bold">Name: {userData.user.name}</h2>
                                    <p className="text-sm text-gray-500">Email: {userData.user.email}</p>
                                    <p className="text-sm text-gray-500">Role: {userData.user.role}</p>
                                    <p className="mt-1 text-sm font-semibold">
                                        Overall patients: {userData.overall_total_patients} |{" "}
                                        {userData.overall_percentage}
                                    </p>
                                </div>
                                <span className="text-gray-500 text-xl">
                                    {isOpen ? "▲" : "▼"}
                                </span>
                            </div>

                            {/* Pie Chart (Always visible) */}
                            <div className="flex justify-center my-4">
                                <PieChart width={250} height={250}>
                                    <Pie
                                        data={pieData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={60}
                                        label={(entry) => `${entry.value}%`}
                                    >
                                        {pieData.map((entry, idx) => (
                                            <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </div>

                            {/* ACCORDION CONTENT */}
                            <div
                                className={`transition-all duration-500 overflow-hidden ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                                    }`}
                            >
                                <div className="mt-4">
                                    <h3 className="font-semibold text-3xl text-gray-700">All patients: {count}</h3>
                                </div>
                                <div className="mt-4">
                                </div>
                                {/* <div className="mt-4 space-y-2">
                                    <h3 className="font-semibold text-gray-700">Monthly patients:</h3>


                                    <span className="text-l text-gray-500 font-medium">
                                        (MonthlyTotal: {userData.monthly.total} )
                                    </span>
                                    <br />
                                    {userData.monthly.patients.length === 0 && (
                                        <p className="text-gray-400 text-sm">No patients this month</p>
                                    )}

                                    {userData.monthly.patients.map((patient) => (

                                        <div
                                            key={patient.id}
                                            className="border p-2 rounded-md shadow-sm hover:shadow-md"
                                        >
                                            <p className="font-medium"><span className="font-medium">Name: </span>{patient.name}</p>
                                            <p className="font-medium"><span className="font-medium">Ward: </span>{patient.ward}</p>
                                            <p className="text-xs text-gray-500"><span className="font-medium">Save date: </span>{patient.saved_date}</p>
                                        </div>
                                    ))}
                                </div>


                                <div className="mt-4">
                                    <h3 className="font-semibold">Daily patients</h3>
                                    <span className="text-l text-gray-500 font-medium">
                                        (Daily Total: {userData.daily.total} )
                                    </span>
                                    <br />
                                    {userData.daily.patients.map((t) => (
                                        <p key={t.id} className="text-sm border-b py-1">
                                            {t.name} – {t.saved_date}
                                        </p>
                                    ))}
                                </div>


                                <div className="mt-4">
                                    <h3 className="font-semibold">Weekly patients</h3>
                                    <span className="text-l text-gray-500 font-medium">
                                        (Daily Total: {userData.weekly.total} )
                                    </span>
                                    {userData.weekly.patients.map((t) => (
                                        <p key={t.id} className="text-sm border-b py-1">
                                            {t.name} – {t.saved_date}
                                        </p>
                                    ))}
                                </div> */}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>

    );
}