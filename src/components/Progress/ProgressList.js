import React, { useEffect, useState } from "react";
import { axiosGet, axiosPost } from "../../utils/axios";
import ProgressForm from "./ProgressForm";
import ProgressChart from "./ProgressChart";

const ProgressList = () => {
    const [progress, setProgress] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const [filterMonth, setFilterMonth] = useState("");
    const [filterSubject, setFilterSubject] = useState("");

    const filteredProgress = progress.filter(p => {
        const matchMonth = filterMonth ? new Date(p.date).getMonth() + 1 === parseInt(filterMonth) : true;
        const matchSubject = filterSubject ? p.subject === filterSubject : true;
        return matchMonth && matchSubject;
    });

    const fetchProgress = async () => {
        const res = await axiosGet({ url: "/api/progress" });
        setProgress(res.data);
    };

    useEffect(() => {
        fetchProgress();
    }, []);

    const handleAdd = () => setShowModal(true);

    const handleSave = async (newData) => {
        await axiosPost({ url: "/api/progress", payload: newData });
        setShowModal(false);
        fetchProgress();
    };

    return (
        <>
            <div>
                <div className="container mt-4">
                    <h2 className="text-center mb-4">📊 Academic Progress Tracker</h2>

                    <div className="text-end mb-3">
                        <button className="btn btn-primary" onClick={handleAdd}>
                            ➕ Add Progress
                        </button>
                    </div>
                    <div className="row mb-3">
                        <div className="col-md-6">
                            <label>Filter by Month</label>
                            <select
                                className="form-select"
                                value={filterMonth}
                                onChange={(e) => setFilterMonth(e.target.value)}
                            >
                                <option value="">All Months</option>
                                {[...Array(12).keys()].map((m) => (
                                    <option key={m + 1} value={m + 1}>
                                        {new Date(0, m).toLocaleString("default", { month: "long" })}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-6">
                            <label>Filter by Subject</label>
                            <select
                                className="form-select"
                                value={filterSubject}
                                onChange={(e) => setFilterSubject(e.target.value)}
                            >
                                <option value="">All Subjects</option>
                                {[...new Set(progress.map((p) => p.subject))].map((subj) => (
                                    <option key={subj} value={subj}>
                                        {subj}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-bordered">
                            <thead className="table-dark">
                                <tr>
                                    <th>Student</th>
                                    <th>Subject</th>
                                    <th>Exam</th>
                                    <th>Score</th>
                                    <th>Total</th>
                                    <th>Date</th>
                                    <th>Notes</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProgress.map((p) => (
                                    <tr key={p._id}>
                                        <td>{p.studentName}</td>
                                        <td>{p.subject}</td>
                                        <td>{p.examName}</td>
                                        <td>{p.score}</td>
                                        <td>{p.totalMarks}</td>
                                        <td>{new Date(p.date).toLocaleDateString()}</td>
                                        <td>{p.notes}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {showModal && (
                        <ProgressForm onClose={() => setShowModal(false)} onSave={handleSave} />
                    )}
                </div>
                <ProgressChart />
            </div>
        </>
    );
};

export default ProgressList;
