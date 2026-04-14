import React, { useState } from "react";
import { axiosPost } from '../../utils/axios';

const AddAppointmentForm = () => {
    const [form, setForm] = useState({
        student: "",
        staff: "",
        type: "",
        format: "",
        date: "",
        time: "",
        status: "Requested",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axiosPost({
                url: "/api/appointments",
                payload: form,
            });

            alert("Appointment added successfully!");
            console.log("Response:", res.data);

            window.location.reload();

        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Failed to submit.");
        }
    };

    return (
        <>


            <h2 className="text-xl font-bold text-center my-4">Create Appointment</h2>

            <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto p-4 border rounded d-flex justify-content-between">
                <input
                    type="text"
                    name="student"
                    placeholder="Student Name"
                    value={form.student}
                    onChange={handleChange}
                    className="w-full border p-2"
                    required
                />
                <input
                    type="text"
                    name="staff"
                    placeholder="Staff Name"
                    value={form.staff}
                    onChange={handleChange}
                    className="w-full border p-2"
                    required
                />
                <select name="type" value={form.type} onChange={handleChange} className="w-full border p-2">
                    <option value="">Select Type</option>
                    <option value="Academic">Academic</option>
                    <option value="Job">Job</option>
                    <option value="Others">Others</option>
                </select>
                <select name="format" value={form.format} onChange={handleChange} className="w-full border p-2">
                    <option value="">Select Format</option>
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                </select>
                <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    className="w-full border p-2"
                    required
                />
                <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    className="w-full border p-2"
                    required
                />

                <button type="submit" className="bg-blue-600 text-dark px-4 py-2 rounded">
                    Submit
                </button>
            </form>

        </>
    );
};

export default AddAppointmentForm;
