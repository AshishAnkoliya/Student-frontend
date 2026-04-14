import React, { useEffect, useState } from "react";
import SkillModal from "./SkillModal";
import { axiosDelete, axiosGet } from "../../utils/axios";
import ToastNotification from "../common/ToastNotification";

const SkillList = () => {
  const [skills, setSkills] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const showToast = (msg, type = "success") => {
    setToast({ show: true, message: msg, type });
  };

  const fetchSkills = async () => {
    try {
      const res = await axiosGet({ url: "api/skills" });
      setSkills(res.data);
    } catch (err) {
      console.error("Failed to fetch skills:", err);
    }
  };

  const handleEdit = (skill) => {
    setSelectedSkill(skill);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await axiosDelete({ url: `api/skills/${id}` });
      fetchSkills();
      showToast("Skill deleted successfully", "success");
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  return (
    <div className="container my-5">
      {toast.show && (
        <ToastNotification
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>📈 Skill Development Tracker</h2>
        <button className="btn btn-outline-dark" onClick={() => {
          setSelectedSkill(null);
          setShowModal(true);
        }}>
          ➕ Add Skill
        </button>
      </div>

      {skills.length === 0 ? (
        <p className="text-muted text-center">No skills tracked yet.</p>
      ) : (
        <div className="row">
          {skills.map(skill => (
            <div key={skill._id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{skill.name}</h5>
                  <p className="card-subtitle mb-1 text-muted">{skill.category} • {skill.level}</p>
                  <div className="progress my-2" style={{ height: "10px" }}>
                    <div
                      className={`progress-bar ${skill.completed ? "bg-success" : "bg-secondary"}`}
                      role="progressbar"
                      style={{ width: `${skill.progress}%` }}
                      aria-valuenow={skill.progress}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    />
                  </div>
                  <p className="small mb-2">Progress: {skill.progress}%</p>
                  <p className="small">{skill.notes}</p>
                  {skill.resourceLinks && skill.resourceLinks.length > 0 && (
                    <ul className="small ps-3">
                      {skill.resourceLinks.map((link, i) => (
                        <li key={i}><a href={link} target="_blank" rel="noopener noreferrer">{link}</a></li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="card-footer d-flex justify-content-between">
                  <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(skill)}>✏️ Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(skill._id)}>🗑️ Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <SkillModal
          skill={selectedSkill}
          onClose={() => setShowModal(false)}
          onRefresh={fetchSkills}
          showToast={showToast}
        />
      )}
    </div>
  );
};

export default SkillList;
