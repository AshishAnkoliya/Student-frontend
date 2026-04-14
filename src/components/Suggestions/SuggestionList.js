import React, { useEffect, useState } from "react";
import { axiosGet } from "../../utils/axios";

const SuggestionList = () => {
  const [suggestions, setSuggestions] = useState([]);

  const fetchSuggestions = async () => {
    try {
      const res = await axiosGet({ url: "/api/suggestions" });
      setSuggestions(res.data);
    } catch (err) {
      console.error("Error fetching suggestions:", err);
    }
  };

  useEffect(() => {
    fetchSuggestions();
  }, []);

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">📮 Suggestion Box Entries</h2>
      {suggestions.length === 0 ? (
        <p className="text-muted text-center">No suggestions submitted yet.</p>
      ) : (
        <div className="table-responsive shadow-sm">
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Category</th>
                <th>Message</th>
                <th>Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {suggestions.map((sugg, index) => (
                <tr key={sugg._id}>
                  <td>{index + 1}</td>
                  <td>{sugg.category}</td>
                  <td>{sugg.message}</td>
                  <td>{new Date(sugg.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SuggestionList;
