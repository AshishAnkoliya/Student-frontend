import React, { useEffect, useState } from "react";
import ExamModal from "./ExamModal";
import { axiosDelete, axiosGet } from "../../utils/axios";
import ToastNotification from "../common/ToastNotification";

const ExamList = () => {
    const [exams, setExams] = useState([]);
    const [selectedExam, setSelectedExam] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [toast, setToast] = useState({ show: false, message: "", type: "success" });

    const showToast = (msg, type = "success") => {
        setToast({ show: true, message: msg, type });
    };

    const fetchExams = async () => {
        try {
            const res = await axiosGet({ url: "api/exams" });
            setExams(res.data);
        } catch (err) {
            console.error("Fetch failed", err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axiosDelete({ url: `api/exams/${id}` });
            showToast("Exam deleted", "success");
            fetchExams();
        } catch (err) {
            console.error("Delete failed", err);
        }
    };

    useEffect(() => {
        fetchExams();
    }, []);

    return (
        <div className="container my-5">
            {toast.show && (
                <ToastNotification
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast({ ...toast, show: false })}
                    variant="bar"
                />
            )}

            <h2 className="text-center mb-4">📅 Exam Schedule</h2>

            {/* Image banner */}
            <div className="text-center mb-4">
                <img
                    src="/assets/Images/Exam/exam.webp"
                    alt="Student studying for exams"
                    className="img-fluid"
                    style={{ maxWidth: "200px" }}
                />
            </div>


            <div className="text-center mb-3">
                <button className="btn btn-dark" onClick={() => {
                    setSelectedExam(null);
                    setShowModal(true);
                }}>
                    ➕ Add Exam
                </button>
            </div>

            <div className="table-responsive">
                <table className="table table-bordered text-center">
                    <thead className="table-light">
                        <tr>
                            <th>Subject</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Location</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {exams.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-muted">No exams scheduled.</td>
                            </tr>
                        )}
                        {exams.map((exam) => (
                            <tr key={exam._id}>
                                <td>{exam.subject}</td>
                                <td>{new Date(exam.examDate).toLocaleDateString()}</td>
                                <td>{exam.time}</td>
                                <td>{exam.location}</td>
                                <td>{exam.description}</td>
                                <td>
                                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => {
                                        setSelectedExam(exam);
                                        setShowModal(true);
                                    }}>
                                        ✏️ Edit
                                    </button>
                                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(exam._id)}>
                                        🗑️ Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <ExamModal
                    exam={selectedExam}
                    onClose={() => setShowModal(false)}
                    onRefresh={fetchExams}
                    showToast={showToast}
                />
            )}
        </div>
    );
};

export default ExamList;
