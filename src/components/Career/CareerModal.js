import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";
import { toast } from "react-toastify";

const CareerModal = ({ career, onClose, onRefresh }) => {
  const [form, setForm] = useState({
    studentName: "",
    careerTitle: "",
    field: "",
    interestLevel: 5,
    explorationStatus: "Not Started",
    targetCareerDate: "",
    notes: "",
  });

  useEffect(() => {
    if (career) {
      setForm({
        studentName: career.studentName || "",
        careerTitle: career.careerTitle || "",
        field: career.field || "",
        interestLevel: career.interestLevel || 5,
        explorationStatus: career.explorationStatus || "Not Started",
        targetCareerDate: career.targetCareerDate?.split("T")[0] || "",
        notes: career.notes || "",
      });
    }
  }, [career]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form };
      if (career?._id) {
        await axiosPut({ url: `/api/careers/${career._id}`,payload });
        toast.success("Career updated!");
      } else {
        await axiosPost({ url: "/api/careers",payload });
        toast.success("Career added!");
      }
      onClose();
      onRefresh();
    } catch (err) { 
      console.error("Save failed:", err);
      toast.error("Failed to save career");
    }
  };

  return (
    <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">{career ? "Edit Career" : "Add Career"}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            {[
              { label: "Student Name", name: "studentName" },
              { label: "Career Title", name: "careerTitle" },
              { label: "Field", name: "field" },
              { label: "Interest Level (1–10)", name: "interestLevel", type: "number" },
              { label: "Target Date", name: "targetCareerDate", type: "date" },
            ].map(({ label, name, type = "text" }) => (
              <div key={name} className="mb-2">
                <label className="form-label">{label}</label>
                <input
                  name={name}
                  type={type}
                  className="form-control"
                  value={form[name]}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}

            <div className="mb-2">
              <label className="form-label">Exploration Status</label>
              <select name="explorationStatus" className="form-select" value={form.explorationStatus} onChange={handleChange}>
                <option>Not Started</option>
                <option>In Progress</option>
                <option>Explored</option>
              </select>
            </div>

            <div className="mb-2">
              <label className="form-label">Notes</label>
              <textarea
                name="notes"
                rows="3"
                className="form-control"
                value={form.notes}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" type="button" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" type="submit">
              {career ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CareerModal;
