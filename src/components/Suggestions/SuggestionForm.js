import React, { useState } from "react";
import { axiosPost } from "../../utils/axios";
// import SuggestionList from "./SuggestionList";

const SuggestionForm = () => {
    const [message, setMessage] = useState("");
    const [category, setCategory] = useState("General");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axiosPost({ url: "/api/suggestions", payload: { message, category } });
        setSubmitted(true);
        setMessage("");
    };

    return (
        <>
            <div className="container my-5">
                <h2 className="text-center mb-3">Suggestion Box</h2>
                {submitted && <div className="alert alert-success">Thanks for your suggestion!</div>}
                <form onSubmit={handleSubmit} className="card p-4 shadow-lg">
                    <div className="mb-3">
                        <label className="form-label">Feedback Category</label>
                        <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                            <option>General</option>
                            <option>Website</option>
                            <option>Internship</option>
                            <option>Feature Request</option>
                            <option>Complaint</option>
                        </select>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Your Suggestion / Feedback</label>
                        <textarea
                            className="form-control"
                            rows="4"
                            required
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-outline-primary w-100">Submit Anonymously</button>
                </form>
            </div>
            {/* <SuggestionList /> */}
        </>
    );
};

export default SuggestionForm;
