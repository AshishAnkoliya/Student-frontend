// components/Goals/GoalList.js

import React, { useEffect, useState } from "react";
import GoalModal from "./GoalModal";
import { axiosGet, axiosPost, axiosPut, axiosDelete } from "../../utils/axios";
import ToastNotification from "../common/ToastNotification";

const GoalList = () => {
    const [goals, setGoals] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editGoal, setEditGoal] = useState(null);
    const [filter, setFilter] = useState("all"); // all | completed | pending

    const [toast, setToast] = useState({ show: false, message: "", type: "success" });

    const showToast = (msg, type = "success") => {
        setToast({ show: true, message: msg, type });
    };


    const fetchGoals = async () => {
        try {
            const res = await axiosGet({ url: "/api/goals" });
            setGoals(res.data);
        } catch (err) {
            console.error("Error fetching goals", err);
        }
    };

    const filteredGoals = goals.filter(goal => {
        if (filter === "completed") return goal.isCompleted;
        if (filter === "pending") return !goal.isCompleted;
        return true; // show all
    });

    const handleAddClick = () => {
        setEditGoal(null);
        setShowModal(true);
    };

    const handleEdit = (goal) => {
        setEditGoal(goal);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this goal?")) {
            await axiosDelete({ url: `/api/goals/${id}` });
            showToast("Goal deleted successfully", "success");
            fetchGoals();
        }
    };

    //   const handleToggleComplete = async (goal) => {
    //     await axiosPut({
    //       url: `/api/goals/${goal._id}/complete`,
    //       payload: { ...goal, completed: !goal.completed },
    //     });
    //     fetchGoals();
    //   };

    const handleToggleComplete = async (goal) => {
        try {
            const updatedGoal = { ...goal, isCompleted: !goal.isCompleted };
            await axiosPut({
                url: `/api/goals/${goal._id}/complete`,
                payload: updatedGoal,
            });

            // Optimistically update local state for instant UI feedback
            setGoals((prevGoals) =>
                prevGoals.map((g) => (g._id === goal._id ? updatedGoal : g))
            );
        } catch (err) {
            console.error("Failed to update goal status", err);
        }
    };


    const handleSave = async (goalData) => {
        if (goalData._id) {
            await axiosPut({ url: `/api/goals/${goalData._id}`, payload: goalData });
            showToast("Goal updated successfully", "success");
        } else {
            await axiosPost({ url: "/api/goals", payload: goalData });
            showToast("Goal added successfully", "success");

        }
        setShowModal(false);
        fetchGoals();
    };

    useEffect(() => {
        fetchGoals();
    }, []);

    return (

        <div className="container my-5">
            {toast.show && (
                <ToastNotification
                    message={toast.message}
                    type={toast.type}
                    variant="bar" // or "slide" or "box or "bar" or "fade" or "bottom"
                    onClose={() => setToast({ ...toast, show: false })}
                />
            )}
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-5">
                <h2 className="mb-2 mb-sm-0">🎯 Student Goal Tracker</h2>
                <button className="btn btn-primary" onClick={handleAddClick}>
                    + Add Goal
                </button>
            </div>

            <div className="mb-3">
                <div className="btn d-flex justify-content-center gap-3 rounded mb-4">
                    <button
                        className={`btn btn-outline-primary ${filter === "all" ? "active" : ""}`}
                        onClick={() => setFilter("all")}
                    >
                        All
                    </button>
                    <button
                        className={`btn btn-outline-success ${filter === "completed" ? "active" : ""}`}
                        onClick={() => setFilter("completed")}
                    >
                        Completed
                    </button>
                    <button
                        className={`btn btn-outline-warning ${filter === "pending" ? "active" : ""}`}
                        onClick={() => setFilter("pending")}
                    >
                        Pending
                    </button>
                </div>
            </div>

            {/* ✅ PROGRESS OVERVIEW */}
            {goals.length > 0 && (
                <div className="mb-4">
                    <h5 className="mb-3">📊 Progress Overview</h5>
                    <div className="progress" style={{ height: "24px" }}>
                        <div
                            className="progress-bar progress-bar-striped bg-success"
                            role="progressbar"
                            style={{ width: `${(goals.filter(g => g.isCompleted).length / goals.length) * 100}%` }}
                        >
                            {Math.round((goals.filter(g => g.isCompleted).length / goals.length) * 100)}% Completed
                        </div>
                    </div>
                </div>
            )}

            {filteredGoals.length === 0 ? (
                <p className="text-muted text-center">No goals found for selected filter.</p>
            ) : (
                <div className="table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-dark text-center">
                            <tr>
                                <th>Student</th>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Due Date</th>
                                <th>Status</th>
                                <th style={{ minWidth: "200px" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredGoals.map((goal) => (
                                <tr key={goal._id}>
                                    <td>{goal.studentName}</td>
                                    <td>{goal.title}</td>
                                    <td>{goal.description}</td>
                                    <td>{new Date(goal.dueDate).toLocaleDateString()}</td>
                                    <td>
                                        {goal.isCompleted ? (
                                            <span className="badge bg-success">Completed</span>
                                        ) : (
                                            <span className="badge bg-warning text-dark">Pending</span>
                                        )}
                                    </td>
                                    <td className="text-center">
                                        <div className="d-flex flex-wrap justify-content-center gap-2">
                                            <button
                                                className="btn btn-sm btn-info"
                                                onClick={() => handleEdit(goal)}
                                            >
                                                ✏️ Edit
                                            </button>
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => handleDelete(goal._id)}
                                            >
                                                🗑️ Delete
                                            </button>
                                            <button
                                                className={`btn btn-sm ${goal.completed ? "btn-secondary" : "btn-success"}`}
                                                onClick={() => handleToggleComplete(goal)}
                                            >
                                                {goal.isCompleted ? "Mark Incomplete" : "Mark Complete"}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <GoalModal
                    goal={editGoal}
                    onClose={() => setShowModal(false)}
                    onSave={handleSave}
                    showToast={showToast} // ✅ pass this function down
                />
            )}
        </div>

    );
};

export default GoalList;
