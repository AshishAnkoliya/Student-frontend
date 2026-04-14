import React, { useEffect, useState } from "react";
import { axiosDelete, axiosGet } from "../../utils/axios";
import JournalModal from "./JournalModal";
import ToastNotification from "../common/ToastNotification";

const JournalList = () => {
    const [journals, setJournals] = useState([]);
    const [selectedJournal, setSelectedJournal] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [toast, setToast] = useState({ show: false, message: "", type: "success" });

    const showToast = (msg, type = "success") => {
        setToast({ show: true, message: msg, type });
    };

    const fetchJournals = async () => {
        try {
            const res = await axiosGet({ url: "api/journals" });
            setJournals(res.data);
        } catch (err) {
            console.error("Failed to fetch journals:", err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axiosDelete({ url: `api/journals/${id}` });
            showToast("Journal deleted", "success");
            fetchJournals();
        } catch (err) {
            console.error("Delete failed:", err);
        }
    };

    useEffect(() => {
        fetchJournals();
    }, []);

    return (
        <div className="container my-5">
            {toast.show && (
                <ToastNotification
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast({ ...toast, show: false })}
                />
            )}

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>📓 Student Journal</h2>
                <button className="btn btn-dark" onClick={() => {
                    setSelectedJournal(null);
                    setShowModal(true);
                }}>
                    ➕ Add Entry
                </button>
            </div>

            {journals.length === 0 ? (
                <p className="text-muted text-center">No entries yet.</p>
            ) : (
                <div className="row">
                    {journals.map((j) => (
                        <div key={j._id} className="col-md-4 mb-3">
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <h5 className="card-title">{j.title}</h5>
                                    <p className="card-text">{j.entry ? j.entry.slice(0, 100) + "..." : "No content"}</p>
                                    <p className="text-muted small">{new Date(j.date).toLocaleDateString()}</p>
                                    <span className="badge bg-secondary me-1">{j.mood}</span>
                                    {j.tags?.map((tag, i) => (
                                        <span key={i} className="badge bg-info text-dark me-1">{tag}</span>
                                    ))}
                                </div>
                                <div className="card-footer d-flex justify-content-between">
                                    <button className="btn btn-sm btn-outline-primary" onClick={() => {
                                        setSelectedJournal(j);
                                        setShowModal(true);
                                    }}>
                                        ✏️ Edit
                                    </button>
                                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(j._id)}>
                                        🗑️ Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <JournalModal
                    journal={selectedJournal}
                    onClose={() => setShowModal(false)}
                    onRefresh={fetchJournals}
                    showToast={showToast}
                />
            )}
        </div>
    );
};

export default JournalList;
