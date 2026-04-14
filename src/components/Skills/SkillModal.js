import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";

const SkillModal = ({ skill, onClose, onRefresh, showToast }) => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    level: "Beginner",
    progress: 0,
    completed: false,
    notes: "",
    resourceLinks: ""
  });

  useEffect(() => {
    if (skill) {
      setFormData({
        ...skill,
        resourceLinks: (skill.resourceLinks || []).join(", "),
      });
    } else {
      setFormData({
        name: "",
        category: "",
        level: "Beginner",
        progress: 0,
        completed: false,
        notes: "",
        resourceLinks: ""
      });
    }
  }, [skill]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      resourceLinks: formData.resourceLinks
        ? formData.resourceLinks.split(",").map(link => link.trim())
        : [],
    };

    try {
      if (skill) {
        await axiosPut({ url: `api/skills/${skill._id}`, payload });
        showToast("Skill updated successfully", "success");
      } else {
        await axiosPost({ url: "api/skills", payload });
        showToast("Skill added successfully", "success");
      }
      onClose();
      onRefresh();
    } catch (err) {
      console.error("Skill save failed:", err);
    }
  };

  return (
    <div className="modal show fade d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">{skill ? "Edit Skill" : "Add Skill"}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            {["name", "category", "notes", "resourceLinks"].map(field => (
              <div key={field} className="mb-3">
                <label className="form-label text-capitalize">{field}</label>
                <input
                  className="form-control"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  required={field !== "notes"}
                />
              </div>
            ))}
            <div className="mb-3">
              <label className="form-label">Level</label>
              <select className="form-select" name="level" value={formData.level} onChange={handleChange}>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Progress (%)</label>
              <input
                type="number"
                className="form-control"
                name="progress"
                value={formData.progress}
                onChange={handleChange}
                min="0"
                max="100"
              />
            </div>
            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                name="completed"
                checked={formData.completed}
                onChange={handleChange}
              />
              <label className="form-check-label">Completed</label>
            </div>
          </div>
          <div className="modal-footer">
            <button type="submit" className="btn btn-dark">
              {skill ? "Update Skill" : "Add Skill"}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SkillModal;
