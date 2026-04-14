import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";

const AssignmentModal = ({ assignment, onClose, onRefresh }) => {
    
  const [form, setForm] = useState({
    subject: "",
    title: "",
    description: "",
    dueDate: "",
    submitted: false,
  });

  useEffect(() => {
    if (assignment) {
      setForm({
        subject: assignment.subject,
        title: assignment.title,
        description: assignment.description,
        dueDate: assignment.dueDate.slice(0, 10),
        submitted: assignment.submitted,
      });
    }
  }, [assignment]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (assignment) {
      await axiosPut({
        url: `/api/assignments/${assignment._id}`,
        payload: form,
      });
    } else {
      await axiosPost({
        url: "/api/assignments",
        payload: form,
      });
    }

    onRefresh();
    onClose();
  };

  return (
    <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(7, 4, 2, 0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">
              {assignment ? "Edit Assignment" : "New Assignment"}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label>Subject</label>
              <input
                type="text"
                className="form-control"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label>Title</label>
              <input
                type="text"
                className="form-control"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label>Description</label>
              <textarea
                className="form-control"
                name="description"
                rows="3"
                value={form.description}
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="mb-3">
              <label>Due Date</label>
              <input
                type="date"
                className="form-control"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                id="submitted"
                name="submitted"
                checked={form.submitted}
                onChange={handleChange}
              />
              <label className="form-check-label" htmlFor="submitted">
                Mark as Submitted
              </label>
            </div>
          </div>
          <div className="modal-footer">
            <button type="submit" className="btn btn-dark">
              {assignment ? "Update" : "Create"}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssignmentModal;
