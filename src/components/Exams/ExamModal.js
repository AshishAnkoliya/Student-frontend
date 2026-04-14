import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";

const ExamModal = ({ exam, onClose, onRefresh, showToast }) => {
  const [subject, setSubject] = useState("");
  const [examDate, setExamDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (exam) {
      setSubject(exam.subject);
      setExamDate(exam.examDate?.slice(0, 10));
      setTime(exam.time);
      setLocation(exam.location);
      setDescription(exam.description);
    } else {
      setSubject("");
      setExamDate("");
      setTime("");
      setLocation("");
      setDescription("");
    }
  }, [exam]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { subject, examDate, time, location, description };
    try {
      if (exam) {
        await axiosPut({ url: `api/exams/${exam._id}`, payload });
        showToast("Exam updated successfully", "success");
      } else {
        await axiosPost({ url: "api/exams", payload });
        showToast("Exam created successfully", "success");
      }
      onClose();
      onRefresh();
    } catch (err) {
      console.error("Save failed", err);
      showToast("Failed to save exam", "error");
    }
  };

  return (
    <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">{exam ? "Edit Exam" : "New Exam"}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Subject</label>
              <input className="form-control" value={subject} onChange={(e) => setSubject(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Exam Date</label>
              <input type="date" className="form-control" value={examDate} onChange={(e) => setExamDate(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Time</label>
              <input className="form-control" value={time} onChange={(e) => setTime(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Location</label>
              <input className="form-control" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea className="form-control" rows="3" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
            </div>
          </div>
          <div className="modal-footer">
            <button type="submit" className="btn btn-dark">{exam ? "Update" : "Create"}</button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExamModal;
