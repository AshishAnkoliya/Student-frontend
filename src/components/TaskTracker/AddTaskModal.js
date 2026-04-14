import React, { useState, useRef, useEffect } from "react";
import { axiosPost } from "../../utils/axios";
import * as bootstrap from "bootstrap";

const AddTaskModal = ({ onSuccess }) => {
    const modalRef = useRef();
    const [form, setForm] = useState({
        title: "",
        description: "",
        dueDate: "",
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        new bootstrap.Modal(modalRef.current);
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;
        setLoading(true);
        try {
            await axiosPost({
                url: "/api/tasks",
                payload: form,
            });
            onSuccess();
            setForm({ title: "", description: "", dueDate: "" });
            bootstrap.Modal.getInstance(modalRef.current).hide();
        } catch (err) {
            console.error("Add task failed", err);
            alert("Failed to create task");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>

            <div className="text-center mt-4 mb-3">
                <button className="btn btn-primary mb-3" data-bs-toggle="modal" data-bs-target="#addTaskModal">
                    + Add Task
                </button>
            </div>

            <div
                className="modal fade"
                id="addTaskModal"
                ref={modalRef}
                tabIndex="-1"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <form onSubmit={handleSubmit} className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Add Task</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <input
                                type="text"
                                name="title"
                                className="form-control mb-2"
                                placeholder="Title"
                                value={form.title}
                                onChange={handleChange}
                                required
                            />
                            <textarea
                                name="description"
                                className="form-control mb-2"
                                placeholder="Description"
                                value={form.description}
                                onChange={handleChange}
                            ></textarea>
                            <input
                                type="date"
                                name="dueDate"
                                className="form-control mb-2"
                                value={form.dueDate}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="modal-footer">
                            <button type="submit" className="btn btn-success" disabled={loading}>
                                {loading ? "Saving..." : "Submit"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default AddTaskModal;
