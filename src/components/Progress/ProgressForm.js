import React, { useState } from "react";

const ProgressForm = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    studentName: "",
    subject: "",
    examName: "",
    score: "",
    totalMarks: 100,
    notes: "",
    date: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal d-block" tabIndex="-1" style={{ background: "#00000066" }}>
      <div className="modal-dialog">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">➕ Add Academic Progress</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            {["studentName", "subject", "examName", "score", "totalMarks", "date", "notes"].map((field) => (
              <div className="mb-3" key={field}>
                <label className="form-label">
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                <input
                  type={field === "date" ? "date" : "text"}
                  className="form-control"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  required={["studentName", "subject", "examName", "score", "date"].includes(field)}
                />
              </div>
            ))}
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProgressForm;
