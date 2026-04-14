import React, { useState, useEffect } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";
import { toast } from "react-toastify";

const SyllabusModal = ({ onClose, onSuccess, data }) => {
  const [form, setForm] = useState({
    studentName: "",
    subject: "",
    topic: "",
    status: "Not Started",
    progress: 0,
    targetDate: "",
    notes: "",
  });

  useEffect(() => {
    if (data) {
      setForm({
        studentName: data.studentName || "",
        subject: data.subject || "",
        topic: data.topic || "",
        status: data.status || "Not Started",
        progress: data.progress || 0,
        targetDate: data.targetDate?.split("T")[0] || "",
        notes: data.notes || "",
      });
    }
  }, [data]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form };
      if (data?._id) {
        await axiosPut({ url: `/api/syllabus/${data._id}`, payload });
        console.log("Submitting form:", form);
        toast.success("Syllabus updated!");
      } else {
        await axiosPost({ url: "/api/syllabus", payload });
        console.log("Submitting form:", payload);
        toast.success("Syllabus added!");
      }
      onSuccess();
      onClose();
    } catch {
      toast.error("Failed to submit");
    }
  };

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex justify-content-center align-items-center">
      <div className="bg-white p-4 rounded shadow" style={{ width: "450px" }}>
        <h5 className="mb-3">{data ? "Edit" : "Add"} Syllabus Entry</h5>
        <form onSubmit={handleSubmit}>
          {[
            { label: "Student Name", name: "studentName" },
            { label: "Subject", name: "subject" },
            { label: "Topic", name: "topic" },
            { label: "Status", name: "status" },
            { label: "Progress (%)", name: "progress", type: "number" },
            { label: "Target Date", name: "targetDate", type: "date" },
          ].map(({ label, name, type = "text" }) => (
            <input
              key={name}
              name={name}
              type={type}
              className="form-control mb-2"
              placeholder={label}
              value={form[name]}
              onChange={handleChange}
              required
            />
          ))}
          <textarea
            name="notes"
            className="form-control mb-3"
            placeholder="Notes"
            value={form.notes}
            onChange={handleChange}
          />
          <div className="d-flex justify-content-end gap-2">
            <button className="btn btn-secondary" onClick={onClose} type="button">
              Cancel
            </button>
            <button className="btn btn-success" type="submit">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SyllabusModal; 
