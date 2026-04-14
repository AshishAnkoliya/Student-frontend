import React, { useState, useEffect, useCallback } from "react";
import { axiosGet, axiosDelete } from "../../utils/axios";
import { toast } from "react-toastify";
import ChallengeTrackerModal from "./ChallengeTrackerModal";
import { AnimatePresence, motion } from "framer-motion";
import ChallengePreviewModal from "./ChallengePreviewModal";

const ChallengeTrackerList = () => {
    const [challenges, setChallenges] = useState([]);
    const [selected, setSelected] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [viewModalData, setViewModalData] = useState(null);

    const fetchChallenges = useCallback(async () => {
        try {
            const res = await axiosGet({ url: "/api/challenges" });
            setChallenges(res.data);
        } catch {
            toast.error("Failed to load challenges");
        }
    }, []);

    useEffect(() => {
        fetchChallenges();
    }, [fetchChallenges]);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this challenge?")) return;
        try {
            await axiosDelete({ url: `/api/challenges/${id}` });
            toast.success("Deleted successfully");
            fetchChallenges();
        } catch {
            toast.error("Failed to delete");
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 20 },
    };

    const getRemainingDays = (challenge) => {
        const end = new Date(challenge.startDate);
        end.setDate(end.getDate() + challenge.durationDays);
        const diff = Math.ceil((end - new Date()) / (1000 * 60 * 60 * 24));
        return diff > 0 ? diff : 0;
    };


    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>📅 30-Day Challenge Tracker</h3>
                <button
                    className="btn btn-primary"
                    onClick={() => {
                        setSelected(null);
                        setShowModal(true);
                    }}
                >
                    + Add Challenge
                </button>
            </div>

            <div className="row">
                <AnimatePresence mode="popLayout">
                    {challenges.length > 0 ? (
                        challenges.map((challenge, index) => {
                            const remainingDays = getRemainingDays(challenge);
                            const isUrgent = remainingDays <= 3;

                            return (
                                <motion.div
                                    key={challenge._id}
                                    className="col-md-6 col-lg-4 mb-4"
                                    layout
                                    variants={cardVariants}
                                    initial="hidden"
                                    animate="show"
                                    exit="exit"
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.1,
                                    }}
                                >
                                    <motion.div
                                        layout
                                        className="card p-3 rounded-4 shadow-sm"
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ type: "tween", stiffness: 120 }}
                                    >
                                        <h5 className="mb-2">{challenge.title}</h5>
                                        <p className="small text-muted mb-1">
                                            Start: {new Date(challenge.startDate).toLocaleDateString()}
                                        </p>
                                        <p className="mb-2">
                                            Duration: {challenge.durationDays} days
                                        </p>
                                        <p
                                            className={`badge ${isUrgent ? "bg-danger" : "bg-secondary"
                                                }`}
                                        >
                                            {remainingDays} days remaining
                                        </p>
                                        <div className="d-flex justify-content-end gap-2 mt-3">
                                            <button
                                                className="btn btn-sm btn-outline-info"
                                                onClick={() => setViewModalData(challenge)}
                                            >
                                                View
                                            </button>
                                            <button
                                                className="btn btn-sm btn-outline-primary"
                                                onClick={() => {
                                                    setSelected(challenge);
                                                    setShowModal(true);
                                                }}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => handleDelete(challenge._id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            );
                        })
                    ) : (
                        <div className="text-center text-muted">No challenges found.</div>
                    )}
                </AnimatePresence>
            </div>

            {showModal && (
                <ChallengeTrackerModal
                    challenge={selected}
                    onClose={() => setShowModal(false)}
                    onRefresh={fetchChallenges}
                />
            )}
            {viewModalData && (
                <ChallengePreviewModal
                    challenge={viewModalData}
                    onClose={() => setViewModalData(null)}
                />
            )}
        </div>
    );
};

export default ChallengeTrackerList;
