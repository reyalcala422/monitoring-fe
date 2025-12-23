import { UserInputPatientNav } from "../subComponents/UserInputPatientNav";
import React, { useState } from "react";
import axiosClient from "../../api/axiosClient";
import { useNavigate } from "react-router-dom";

export function UserInput() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [ward, setWard] = useState("");
    const [message, setMessage] = useState("");

    const handelCreatePatient = async () => {
        try {
            const res = await axiosClient.post("/patient", {
                name,
                ward,
            });

            setMessage("Task created successfully!");
            setName("");
            setWard("ward1");
            alert("Patient created successfully");
        } catch (error) {
            if (error.response) {
                setMessage(error.response.data.message || "Validation error");
            } else {
                setMessage("Something went wrong.");
            }
        }
    };
    return (
        <div className="p-20">
            <UserInputPatientNav />

            <div className="flex justify-center">
                <div className="flex items-center  flex-col mt-10 p-10 border-amber-50 rounded-lg shadow-lg  h-[450px]">
                    <h2 className="font-bold text-4xl">Create Patient</h2>

                    <label className="mt-4 font-medium text-2xl">Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Patient name:"
                        className="border h-[50px] w-[400px] rounded-lg p-2  font-medium"
                    />

                    <label className="font-medium text-2xl">Ward</label>
                    <select
                        value={ward}
                        onChange={(e) => setWard(e.target.value)}
                        className="border h-[50px] w-[400px] rounded-lg p-2 cursor-pointer hover:ring-2 hover:ring-blue-400 font-medium"
                    >
                        <option value="OB">OB</option>
                        <option value="Med">Med</option>
                        <option value="Ped">Ped</option>
                    </select>

                    <button
                        onClick={handelCreatePatient}
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg mt-4 btn-press-anim cursor-pointer hover:font-bold hover:bg-blue-600
                        active:text-black hover:ring-red-950"
                    >
                        Insert Patient
                    </button>

                    {message && (
                        <p style={{ marginTop: "15px", color: "green" }}>{message}</p>
                    )}
                </div>
            </div>
        </div>
    );
}