import React, { useEffect, useState } from "react";
import { axiosGet } from "../../utils/axios";

const FeedbackTable = () => {
    const [feedbacks, setFeedbacks] = useState([]);

    useEffect(() => {
        const fetchFeedbacks = async () => {
            try {
                const res = await axiosGet({ url: "/api/feedbacks" });
                setFeedbacks(res.data);
            } catch (err) {
                console.error("Failed to fetch feedbacks:", err);
            }
        };

        fetchFeedbacks();
    }, []);

    return (
        <div className="container my-4">
            <h2 className="mb-3 text-center mb-4 fs-1">All Feedbacks</h2>
            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>#</th>
                        <th>Student</th>
                        <th>Staff</th>
                        <th>Type</th>
                        <th>Format</th>
                        <th>Date</th>
                        <th>Rating</th>
                        <th>Comment</th>
                        <th>Submitted</th>
                    </tr>
                </thead>

                <tbody>
                    {feedbacks.map((fb, index) => (
                        <tr key={fb._id}>
                            <td>{index + 1}</td>
                            <td>{fb.studentName}</td>
                            <td>{fb.appointmentId?.staff}</td>
                            <td>{fb.appointmentId?.type}</td>
                            <td>{fb.appointmentId?.format}</td>
                            <td>{fb.appointmentId?.date}</td>
                            <td>{fb.rating}</td>
                            <td>{fb.comment}</td>
                            <td>{new Date(fb.createdAt).toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default FeedbackTable;
