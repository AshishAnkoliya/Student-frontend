import React, { useEffect, useState } from "react";
import { axiosGet } from "../utils/axios";

const DashboardPage = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchDashboardSummary = async () => {
        try {
            const res = await axiosGet({ url: "/api/dashboard-summary" });
            console.log("Dashboard data response:", res.data); // ✅ Add this
            setData(res.data);
        } catch (err) {
            console.error("Dashboard fetch error:", err?.response || err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardSummary();
    }, []);

    if (loading) return <p className="text-center mt-5">Loading dashboard...</p>;
    if (!data) return <p className="text-center text-danger mt-5">Failed to load dashboard data.</p>;

    return (
        <div className="container my-5">
            <h2 className="text-center mb-5">📊 Dashboard Summary</h2>
            <div className="row g-4 justify-content-center">
                <div className="col-md-3">
                    <div className="card text-bg-primary text-center shadow">
                        <div className="card-body">
                            <h5 className="card-title">Total Appointments</h5>
                            <p className="card-text display-6">{data.totalAppointments}</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card text-bg-warning text-center shadow">
                        <div className="card-body">
                            <h5 className="card-title">Pending Tasks</h5>
                            <p className="card-text display-6">{data.pendingTasks}</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card text-bg-success text-center shadow">
                        <div className="card-body">
                            <h5 className="card-title">Completed Tasks</h5>
                            <p className="card-text display-6">{data.completedTasks}</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card text-bg-dark text-center shadow">
                        <div className="card-body">
                            <h5 className="card-title">Average Rating</h5>
                            <p className="card-text display-6">{data.averageRating}</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card text-bg-info text-center shadow">
                        <div className="card-body">
                            <h5 className="card-title">Total Goals</h5>
                            <p className="card-text display-6">{data.totalGoals}</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card text-bg-success text-center shadow">
                        <div className="card-body">
                            <h5 className="card-title">Completed Goals</h5>
                            <p className="card-text display-6">{data.completedGoals}</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card text-bg-secondary text-center shadow">
                        <div className="card-body">
                            <h5 className="card-title">Total Resources</h5>
                            <p className="card-text display-6">{data.totalResources}</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card text-bg-warning text-center shadow">
                        <div className="card-body">
                            <h5 className="card-title">Read Resources</h5>
                            <p className="card-text display-6">{data.readResources}</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card text-bg-light text-center shadow">
                        <div className="card-body">
                            <h5 className="card-title">To Read</h5>
                            <p className="card-text display-6">{data.toReadResources}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
