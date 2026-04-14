import React, { useState } from "react";
import AddTaskModal from "../components/TaskTracker/AddTaskModal";
import TaskList from "../components/TaskTracker/TaskList";

const TaskTrackerPage = () => {
    const [refresh, setRefresh] = useState(false);

    const handleRefresh = () => setRefresh(!refresh);

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">📋 Task Tracker</h2>
            <AddTaskModal onSuccess={handleRefresh} />
            <TaskList refreshTrigger={refresh} />
        </div>
    );
};

export default TaskTrackerPage;
