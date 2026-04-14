import React, { useEffect, useState } from "react";
import { axiosGet } from "../../utils/axios";
import moment from "moment";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

const COLORS = ["#28a745", "#ffc107", "#dc3545", "#17a2b8", "#6610f2", "#fd7e14"];

const HabitDashboard = () => {
    const [habits, setHabits] = useState([]);
    // const today = moment().format("YYYY-MM-DD");

    const fetchHabits = async () => {
        const res = await axiosGet({ url: "api/habits" });
        setHabits(res.data);
    };

    useEffect(() => {
        fetchHabits();
    }, []);

    const getCompletionStats = () => {
        return habits.map((habit) => {
            const total = habit.progress.length;
            const completed = habit.progress.filter((p) => p.completed).length;
            return {
                name: habit.title,
                value: total ? Math.round((completed / total) * 100) : 0,
            };
        });
    };

    // const getXPData = () => {
    //     return habits.map((habit) => {
    //         let streak = 0;
    //         let date = moment().startOf("day");
    //         while (true) {
    //             const found = habit.progress.find((p) =>
    //                 moment(p.date).startOf("day").isSame(date, "day") && p.completed
    //             );
    //             if (found) {
    //                 streak++;
    //                 date = date.subtract(1, "day");
    //             } else break;
    //         }
    //         return {
    //             name: habit.title,
    //             value: streak * 10,
    //         };
    //     });
    // };

    const getXPData = () => {
        return habits.map((habit) => {
            let streak = 0;

            for (let i = 0; i < 100; i++) {
                const dateToCheck = moment().startOf("day").subtract(i, "days");
                const found = habit.progress.some(
                    (p) =>
                        moment(p.date).startOf("day").isSame(dateToCheck, "day") &&
                        p.completed
                );
                if (found) {
                    streak++;
                } else break;
            }

            return {
                name: habit.title,
                value: streak * 10,
            };
        });
    };

    const completionData = getCompletionStats();
    const xpData = getXPData();

    return (
        <div className="container my-5">
            <h2 className="text-center mb-5">📊 Habit Analytics</h2>

            <div className="d-flex justify-content-evenly">
                {/* Completion Pie Chart */}
                <div className="mb-5 text-center">
                    <h5 className="mb-3">✅ Completion Percentage (Pie)</h5>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={completionData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={110}
                                label
                            >
                                {completionData.map((_, index) => (
                                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* XP Pie Chart */}
                <div className="text-center">
                    <h5 className="mb-3">🔥 XP Earned (Streak × 10)</h5>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={xpData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={110}
                                label
                            >
                                {xpData.map((_, index) => (
                                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default HabitDashboard;
