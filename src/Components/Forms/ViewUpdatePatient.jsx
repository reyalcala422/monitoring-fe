import { tr } from "framer-motion/client";
import { use, useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import { User } from "lucide-react";
import { UserInputPatientNav } from "../subComponents/UserInputPatientNav";
import { Navigation } from "../subComponents/Nav";



export function ViewUpdatePatient() {

    const [patients, setPatients] = useState([]);
    const [count, setCount] = useState(0);
    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState(null);


    const [editName, setEditName] = useState("");
    const [editWard, setEditWard] = useState("");
    const [editStatus, setEditStatus] = useState("");
    const [created_at, setCreatedAt] = useState("");

    useEffect(() => {
        loadPatients();
    }, []);

    const loadPatients = async () => {
        try {
            const res = await axiosClient.get("/all-patients");
            setCount(res.data.count);
            setPatients(res.data.data);
        } catch (error) {
            console.error("Error loading patients:", error);
        }
    };


    // OPEN MODAL WITH PATIENT DETAILS
    const handleView = (patient) => {
        setSelectedPatient(patient);
        setEditName(patient.name);
        setEditWard(patient.ward);
        setEditStatus(patient.status);
        setEditStatus(patient.status || ""); // set initial status
        setCreatedAt(patient.created_at);
        setShowModal(true);
    };

    // UPDATE PATIENT
    const handleUpdate = async () => {
        try {
            await axiosClient.put(`/patient-update/${selectedPatient.id}`, {
                name: editName,
                ward: editWard,
                status: editStatus,
                created_at: created_at,
            });
            // 🔄 AUTO FULL REFRESH
            window.location.reload();
            alert("Patient updated successfully!");
            setShowModal(false);
            loadPatients();
        } catch (error) {
            console.error("Update error:", error);
            alert("Update failed");
        }
    };

    // DELETE PATIENT
    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete this patient?")) return;

        try {
            await axiosClient.delete(`/patient-delete/${selectedPatient.id}`);
            // 🔄 AUTO FULL REFRESH
            window.location.reload();
            alert("Patient deleted!");
            setShowModal(false);
            loadPatients();
        } catch (error) {
            console.error("Delete error:", error);
            alert("Delete failed");
        }
    };

    // SEARCH
    const filteredPatients = patients.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.ward.toLowerCase().includes(search.toLowerCase())
    );

    // status background color
    const getStatusBgColor = (status) => {
        switch (status) {
            case "discharge":
                return "bg-yellow-100 border-blue-500 hover:bg-yellow-200 border-2 border-gray-300";
            case "bill":
                return "border-green-500 bg-green-200 hover:bg-blue-200 border-1 border-gray-300";
            case "hold":
                return "bg-red-200";
            default:
                return "bg-gray-200";
        }
    };
    return (
        <>
            <Navigation />
            <div className="p-5">

                <h1 className="text-3xl font-bold mb-2">Patient List</h1>
                <p className="text-gray-600 mb-4">Total Patients: <strong>{count}</strong></p>

                {/* SEARCH BAR */}
                <input
                    type="text"
                    placeholder="Search patient..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full p-3 border rounded-xl mb-5"
                />

                {/* PATIENT CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredPatients.length === 0 ? (
                        <p>No patient found...</p>
                    ) : (
                        filteredPatients.map((patient) => (
                            <div
                                key={patient.id}
                                className={`bg-white shadow-lg p-5 rounded-2xl border hover:shadow-xl transition hover:cursor-pointer 
                                    hover:ring-2 hover:ring-blue-400 ${getStatusBgColor(patient.status)}`}
                            >
                                <h2 className="text-xl font-bold">Name: {patient.name}</h2>
                                <p className="text-gray-600 mt-2">
                                    <strong>Ward:</strong> {patient.ward}
                                </p>
                                <p className="text-gray-600 mt-2">
                                    <strong>Status:</strong> {patient.status}
                                </p>
                                <p className="text-gray-600 mt-2 font-medium text-sm">
                                    <strong>Created: {new Date(patient.created_at).toLocaleString()}</strong>
                                </p>


                                <button
                                    onClick={() => handleView(patient)}
                                    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 btn-press-anim cursor-pointer"
                                >
                                    View
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* ===================== MODAL ===================== */}
                {showModal && selectedPatient && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-xl ">

                            <h2 className="text-2xl font-bold mb-4">Patient Information</h2>

                            {/* NAME */}
                            <label className="font-semibold">Name:</label>
                            <input
                                type="text"
                                disabled
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className="w-full p-2 border rounded-lg mb-3"
                            />

                            {/* WARD */}
                            <label className="font-semibold">Ward:</label>
                            <input
                                type="text"
                                disabled
                                value={editWard}
                                onChange={(e) => setEditWard(e.target.value)}
                                className="w-full p-2 border rounded-lg mb-3"
                            />

                            {/* ⭐ Status select */}
                            <label className="block mb-2 font-semibold">Status:</label>
                            <select
                                value={editStatus}
                                onChange={(e) => setEditStatus(e.target.value)}
                                className="w-full p-3 border rounded-lg mb-4"
                            >
                                <option value="">Select status</option>
                                <option value="bill">Billing</option>
                                <option value="discharge">To discharge</option>
                                <option value="hold">Hold</option>
                            </select>


                            <p className="text-gray-500 text-sm mb-4">
                                Created: {new Date(selectedPatient.created_at).toLocaleString()}
                            </p>

                            {/* BUTTONS */}
                            <div className="flex justify-between">
                                <button
                                    onClick={handleUpdate}
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg btn-press-anim cursor-pointer"
                                >
                                    Update
                                </button>

                                <button
                                    onClick={handleDelete}
                                    className="bg-red-600 text-white px-4 py-2 rounded-lg btn-press-anim cursor-pointer"
                                >
                                    Delete
                                </button>

                                <button
                                    onClick={() => setShowModal(false)}
                                    className="bg-gray-400 text-white px-4 py-2 rounded-lg btn-press-anim cursor-pointer"
                                >
                                    Close
                                </button>
                            </div>

                        </div>
                    </div>
                )}

            </div>
        </>
    )
}