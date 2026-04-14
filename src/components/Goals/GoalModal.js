// components/Goals/GoalModal.js

import React, { useState, useEffect } from "react";

const GoalModal = ({ goal, onClose, onSave }) => {
  const [form, setForm] = useState({
    studentName: "",
    title: "",
    description: "",
    dueDate: "",
  });

  useEffect(() => {
    if (goal) {
      setForm({
        studentName: goal.studentName,
        title: goal.title,
        description: goal.description,
        dueDate: goal.dueDate.slice(0, 10), // format for input type="date"
        _id: goal._id,
      });
    }
  }, [goal]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.studentName || !form.title || !form.dueDate) {
      alert("Student name, title, and due date are required");
      return;
    }
    onSave(form);
  };

  return (
    <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content shadow">
          <div className="modal-header">
            <h5 className="modal-title">{goal ? "Edit Goal" : "Add New Goal"}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label>Student Name</label>
                <input
                  type="text"
                  name="studentName"
                  className="form-control"
                  value={form.studentName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label>Goal Title</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label>Description</label>
                <textarea
                  name="description"
                  className="form-control"
                  rows="3"
                  value={form.description}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label>Due Date</label>
                <input
                  type="date"
                  name="dueDate"
                  className="form-control"
                  value={form.dueDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose} type="button">
                Cancel
              </button>
              <button className="btn btn-primary" type="submit">
                {goal ? "Update" : "Add"} Goal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default GoalModal;
