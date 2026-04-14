import React, { useCallback, useEffect, useState } from "react";
import { axiosGet, axiosDelete, axiosPut } from "../../utils/axios";
import { toast } from "react-toastify";
import { AnimatePresence, motion } from "framer-motion";
import GroupProjectModal from "./GroupProjectModal";

const GroupProjectList = () => {
    const [projects, setProjects] = useState([]);
    const [selected, setSelected] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [filter, setFilter] = useState("All");

    const [percentage, setPercentage] = useState(0);
    // Calculate real % value
    const completedCount = projects.filter((p) => p.status === "Completed").length;
    const completionPercentage = Math.round((completedCount / projects.length) * 100 || 0);

    // Count-up effect
    useEffect(() => {
        let start = 0;
        const end = completionPercentage;
        const duration = 1000; // 1 second
        const stepTime = 30;
        const increment = end / (duration / stepTime);

        const counter = setInterval(() => {
            start += increment;
            if (start >= end) {
                setPercentage(end);
                clearInterval(counter);
            } else {
                setPercentage(Math.floor(start));
            }
        }, stepTime);

        return () => clearInterval(counter);
    }, [completionPercentage]);

    const fetchProjects = useCallback(async () => {
        try {
            const res = await axiosGet({ url: "/api/group-projects" });
            setProjects(res.data);
        } catch (err) {
            toast.error("Failed to fetch projects");
        }
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Delete this project?")) {
            try {
                await axiosDelete({ url: `/api/group-projects/${id}` });
                toast.success("Deleted");
                fetchProjects();
            } catch {
                toast.error("Failed to delete");
            }
        }
    };

    const toggleStatus = async (project) => {
        const nextStatus = {
            "Not Started": "In Progress",
            "In Progress": "Completed",
            "Completed": "Not Started"
        }[project.status];

        try {
            await axiosPut({
                url: `/api/group-projects/${project._id}`,
                payload: { ...project, status: nextStatus },
            });
            fetchProjects();
        } catch {
            toast.error("Failed to update status");
        }
    };

    const filtered = filter === "All"
        ? projects
        : projects.filter(p => p.status === filter);

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);

    const cardVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        show: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 20, scale: 0.9 },
    };

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold">🤝 Group Project Board</h3>
                <div className="d-flex gap-2">
                    <select
                        className="form-select"
                        style={{ width: 160 }}
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option>All</option>
                        <option>Not Started</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                    </select>
                    <button
                        className="btn btn-dark"
                        onClick={() => {
                            setSelected(null);
                            setShowModal(true);
                        }}
                    >
                        + Add Project
                    </button>
                </div>
            </div>
            {projects.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="position-relative bg-light p-3 rounded-3 shadow-sm border mb-3"
                >
                    <div className="d-flex justify-content-between align-items-center mb-1">
                        <strong className="text-secondary">Project Completion</strong>
                        <small className="text-muted">
                            {percentage}% done
                        </small>
                    </div>

                    <div className="progress rounded-pill" style={{ height: "12px" }}>
                        {/* <div
                            className="progress-bar progress-bar-striped progress-bar-animated bg-success"
                            role="progressbar"
                            style={{ width: `${percentage}%` }}
                        ></div> */}
                        <motion.div
                            className="progress-bar rounded-pill"
                            role="progressbar"
                            style={{
                                width: `${percentage}%`,
                                background: "linear-gradient(90deg, #00c9ff, #92fe9d, #fddb92, #f54ea2, #00c9ff)",
                                backgroundSize: "400% 400%",
                            }}
                            animate={{
                                backgroundPosition: [
                                    "0% 50%",
                                    "100% 50%",
                                    "0% 50%" // loop
                                ],
                            }}
                            transition={{
                                duration: 5,
                                ease: "linear",
                                repeat: Infinity,
                            }}
                        />
                    </div>
                </motion.div>
            )}
            <div className="row">
                <AnimatePresence mode="popLayout">
                    {filtered.length > 0 ? (
                        filtered.map((project, index) => (
                            <motion.div
                                key={project._id}
                                className="col-md-6 col-lg-4 mb-4"
                                variants={cardVariants}
                                // initial={{ opacity: 0, y: 30 }}
                                // animate={{ opacity: 1, y: 0 }}
                                // exit={{ opacity: 0, y: 30, scale: 0.9 }}
                                // transition={{ duration: 0.3 }}
                                layout
                                initial="hidden"
                                animate="show"
                                exit="exit"
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.1,
                                    ease: "easeOut",
                                }} 
                            >
                                <motion.div
                                    layout
                                    className="card h-100 shadow-sm border-0 rounded-4 p-3"
                                    // whileHover={{ scale: 1.02 }}
                                    // whileTap={{ scale: 0.98 }}
                                    // transition={{ type: "spring", stiffness: 100 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    transition={{ type: "tween", stiffness: 120 }}
                                >
                                    <div className="card h-100 shadow border-0 rounded-4 p-4">
                                        <div className="d-flex justify-content-between">
                                            <h5>{project.title}</h5>
                                            <span
                                                className={`badge p-2 ${project.status === "Completed"
                                                    ? "bg-success"
                                                    : project.status === "In Progress"
                                                        ? "bg-primary"
                                                        : "bg-secondary"
                                                    }`}
                                                style={{ cursor: "pointer" }}
                                                onClick={() => toggleStatus(project)}
                                            >
                                                {project.status}
                                            </span>
                                        </div>
                                        <p className="small text-muted mb-1">
                                            Members: {project.members.join(", ")}
                                        </p>
                                        <p>{project.notes || "No notes added."}</p>

                                        <div className="d-flex justify-content-end gap-2">
                                            <button
                                                className="btn btn-sm btn-outline-primary"
                                                onClick={() => {
                                                    setSelected(project);
                                                    setShowModal(true);
                                                }}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => handleDelete(project._id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="text-center text-muted">No projects to show.</div>
                    )}
                </AnimatePresence>
            </div>

            {showModal && (
                <GroupProjectModal
                    project={selected}
                    onClose={() => setShowModal(false)}
                    onRefresh={fetchProjects}
                />
            )}
        </div>
    );
};

export default GroupProjectList;
