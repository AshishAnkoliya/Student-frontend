import React, { useEffect, useState } from "react";
import { axiosGet, axiosPut, axiosDelete } from "../../utils/axios";

const TaskList = ({ refreshTrigger }) => {
    const [tasks, setTasks] = useState([]);

    const fetchTasks = async () => {
        try {
            const res = await axiosGet({ url: "/api/tasks" });
            setTasks(res.data);
        } catch (err) {
            console.error("Fetch error", err);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [refreshTrigger]);

    const handleComplete = async (id) => {
        await axiosPut({ url: `/api/tasks/${id}/complete` });
        fetchTasks();
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this task?")) {
            await axiosDelete({ url: `/api/tasks/${id}` });
            fetchTasks();
        }
    };

    return (
        <div className="table-responsive">
            <table className="table table-bordered text-center">
                <thead className="table-dark">
                    <tr>
                        <th>No</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Due Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map((task, index) => (
                        <tr key={task._id}>
                            <td>{index + 1}</td>
                            <td>{task.title}</td>
                            <td>{task.description}</td>
                            <td>{task.dueDate?.slice(0, 10)}</td>
                            <td className={`fw-bold ${task.status === "Completed" ? "text-success" : "text-warning"}`}>
                                {task.status}
                            </td>
                            <td>
                                {task.status !== "Completed" && (
                                    <button
                                        onClick={() => handleComplete(task._id)}
                                        className="btn btn-sm btn-outline-success me-2"
                                    >
                                        Complete
                                    </button>
                                )}
                                <button
                                    onClick={() => handleDelete(task._id)}
                                    className="btn btn-sm btn-outline-danger"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TaskList;
