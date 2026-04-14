import React, { useEffect, useState } from "react";
import HabitModal from "./HabitModal";
import { axiosGet, axiosDelete, axiosPatch } from "../../utils/axios";
import moment from "moment";
import HabitDashboard from "./HabitDashboard";

const HabitList = () => {
    const [habits, setHabits] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedHabit, setSelectedHabit] = useState(null);

    const today = moment().format("YYYY-MM-DD");

    const fetchHabits = async () => {
        const res = await axiosGet({ url: "api/habits" });
        setHabits(res.data);
    };

    const toggleCheck = async (habitId, completed) => {
        await axiosPatch({
            url: `api/habits/${habitId}/mark`,
            payload: { date: today, completed },
        });
        fetchHabits();
    };

    const handleDelete = async (id) => {
        await axiosDelete({ url: `api/habits/${id}` });
        fetchHabits();
    };

    useEffect(() => {
        fetchHabits();
    }, []);

    return (
        <div className="container my-5">
            <h2 className="text-center mb-4">📈 Habit Tracker</h2>
            <div className="text-center mb-4">
                <button
                    className="btn btn-dark"
                    onClick={() => {
                        setSelectedHabit(null);
                        setShowModal(true);
                    }}
                >
                    ➕ Add Habit
                </button>
            </div>

            <div className="row">
                {habits.length === 0 ? (
                    <p className="text-center text-muted">No habits yet.</p>
                ) : (
                    habits.map((habit) => {
                        const progressToday = habit.progress.find(
                            (p) => moment(p.date).format("YYYY-MM-DD") === today
                        );
                        // const calculateStreak = (progress) => {
                        //     let streak = 0;
                        //     let date = moment().startOf("day");

                        //     while (true) {
                        //         const found = progress.find((p) =>
                        //             moment(p.date).startOf("day").isSame(date, "day") && p.completed
                        //         );
                        //         if (found) {
                        //             streak++;
                        //             date = date.subtract(1, "day");
                        //         } else {
                        //             break;
                        //         }
                        //     }
                        //     return streak;
                        // };
                        const calculateStreak = (progress) => {
                            let streak = 0;

                            for (let i = 0; i < 100; i++) {
                                const dateToCheck = moment().startOf("day").subtract(i, "days");
                                const found = progress.some(
                                    (p) =>
                                        moment(p.date).startOf("day").isSame(dateToCheck, "day") &&
                                        p.completed
                                );
                                if (found) {
                                    streak++;
                                } else {
                                    break;
                                }
                            }

                            return streak;
                        };

                        const streak = calculateStreak(habit.progress || []);

                        return (
                            <div key={habit._id} className="col-md-4 mb-4">
                                <div className="card h-100 shadow">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <strong>{habit.icon} {habit.title}</strong>
                                        <input
                                            type="checkbox"
                                            checked={progressToday?.completed || false}
                                            onChange={(e) => toggleCheck(habit._id, e.target.checked)}
                                            title="Mark today's progress"
                                        />
                                    </div>
                                    <div className="card-body">
                                        <p>Frequency: {habit.frequency}</p>
                                    </div>
                                    <div className="card-footer d-flex justify-content-between">
                                        <button
                                            className="btn btn-sm btn-outline-primary"
                                            onClick={() => {
                                                setSelectedHabit(habit);
                                                setShowModal(true);
                                            }}
                                        >
                                            ✏️ Edit
                                        </button>
                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => handleDelete(habit._id)}
                                        >
                                            🗑️ Delete
                                        </button>
                                    </div>
                                    <p className="mt-2 text-center text-light bg-secondary p-1">🔥 Streak: <strong>{streak}</strong> day{streak !== 1 ? "s" : ""}</p>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
            <HabitDashboard />

            {showModal && (
                <HabitModal
                    habit={selectedHabit}
                    onClose={() => setShowModal(false)}
                    onRefresh={fetchHabits}
                />
            )}
        </div>
    );
};

export default HabitList;
