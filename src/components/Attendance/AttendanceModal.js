import React, { useEffect, useState } from "react";
import { axiosPost } from "../../utils/axios";

const AttendanceModal = ({ attendance, onClose, onRefresh, showToast }) => {
  const [studentName, setStudentName] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  useEffect(() => {
    if (attendance) {
      setStudentName(attendance.studentName);
      setDate(attendance.date);
      setStatus(attendance.status);
    } else {
      setStudentName("");
      setDate("");
      setStatus("Present");
    }
  }, [attendance]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { studentName, date, status };
      await axiosPost({ url: "api/attendance", payload });
      showToast("Attendance marked successfully", "success");
      onClose();
      onRefresh();
    } catch (err) {
      console.error("Save failed:", err);
      showToast("Failed to save attendance", "error");
    }
  };

  return (
    <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }} aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">Mark Attendance</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Student Name</label>
              <input
                className="form-control"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Date</label>
              <input
                type="date"
                className="form-control"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Status</label>
              <select
                className="form-control"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button type="submit" className="btn btn-dark">Create</button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AttendanceModal;
