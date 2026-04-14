import React, { useEffect, useState } from "react";
import { axiosGetWithAuth } from "../../utils/axios";

const AllSuggestions = () => {
    const [suggestions, setSuggestions] = useState([]);

    useEffect(() => {
        const fetchSuggestions = async () => {
            const token = localStorage.getItem("token");
            const res = await axiosGetWithAuth  ({
                url: "/suggestions",
                config: {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                },
            });
            console.log("Token in LocalStorage:", localStorage.getItem("token"));
            setSuggestions(res.data);
        };

        fetchSuggestions();
    }, []);

    return (
        <div className="container mt-4">
            <h2>📋 Admin Suggestion Review</h2>
            <table className="table table-bordered mt-3">
                <thead className="table-dark">
                    <tr>
                        <th>#</th>
                        <th>Category</th>
                        <th>Message</th>
                        <th>Submitted At</th> 
                    </tr>
                </thead>
                <tbody>
                    {suggestions.map((s, i) => (
                        <tr key={s._id}>
                            <td>{i + 1}</td>
                            <td>{s.category}</td>
                            <td>{s.message}</td>
                            <td>{new Date(s.createdAt).toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AllSuggestions;
