import { useEffect, useState } from "react";
import { Navigation } from "../Nav";
import axiosClient from "../../../api/axiosClient";


export function PatientView() {
    const [patients, setPatients] = useState([]);
    const [count, setCount] = useState(0);

    const [patientDischarged, setPatientDischarged] = useState([]);
    const [countPatientDischarged, setCountPatientDischarged] = useState(0);

    useEffect(() => {
        fetchPatients();
        fetchPatientsDischarged();
        const interval = setInterval(() => {
            fetchPatients();
            fetchPatientsDischarged();
        }, 5000); // Fetch every 5 seconds

        return () => clearInterval(interval); // Cleanup on unmount
    }, []);

    const fetchPatients = async () => {
        try {
            const response = await axiosClient.get("/patients/bill");
            setPatients(response.data.data);
            setCount(response.data.count);
        } catch (error) {
            console.error("Error fetching patients:", error);
        }
    }

    const fetchPatientsDischarged = async () => {
        try {
            const response = await axiosClient.get("/patient/discharge");
            setPatientDischarged(response.data.data);
            setCountPatientDischarged(response.data.count);
        } catch (error) {
            console.error("Error fetching discharged patients:", error);
        }
    }


    return (
        <div>
            <Navigation />
            <div className="flex border px-5">
                <div className="pt-20 text-center flex-row bg-blue-200 h-screen w-screen justify-center overflow-auto scroll-smooth" >
                    <p className="font-bold text-4xl">Total: {count}</p>

                    {patients.map((p) => (
                        <div className="hover:bg-gray-100 w-3xl  h-36 border rounded-2xl mt-2 shadow-2xl space-y-1 pt-2
                        transform cursor-pointer transition hover:scale-105 ml-10 focus:border-b-blue-500">
                            <p className="  text-3xl">Name: <span className="font-extrabold">{p.name}</span></p>
                            <p className=" text-2xl">Ward:{p.ward}</p>
                            <p className=" text-2xl">Status: {p.status}</p>
                        </div>
                    ))}

                </div>
                <div className="pt-20 text-center flex-row bg-amber-200 h-screen w-screen justify-center overflow-auto scroll-smooth">
                    <p className="font-bold text-4xl">Total: {countPatientDischarged}</p>

                    {patientDischarged.map((d) => (
                        <div className="hover:bg-gray-100 -3xl  h-36 border rounded-2xl mt-2 shadow-2xl space-y-1 pt-2
                        transform cursor-pointer transition hover:scale-105 ml-10 focus:border-b-blue-500">
                            <p className="  text-3xl">Name: <span className="font-extrabold">{d.name}</span></p>
                            <p className=" text-2xl">Ward:{d.ward}</p>
                            <p className=" text-2xl">Status: {d.status}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}