import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const GroupProjectModal = ({ project, onClose, onRefresh }) => {
  const [title, setTitle] = useState("");
  const [members, setMembers] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("Not Started");

  useEffect(() => {
    if (project) {
      setTitle(project.title || "");
      setMembers(project.members?.join(", ") || "");
      setNotes(project.notes || "");
      setStatus(project.status || "Not Started");
    } else {
      setTitle("");
      setMembers("");
      setNotes("");
      setStatus("Not Started");
    }
  }, [project]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title,
      members: members.split(",").map((m) => m.trim()),
      notes,
      status,
    };

    try {
      if (project?._id) {
        await axiosPut({
          url: `/api/group-projects/${project._id}`,
          payload,
        });
        toast.success("Project updated");
      } else {
        await axiosPost({ url: "/api/group-projects", payload });
        toast.success("Project added");
      }
      onClose();
      onRefresh();
    } catch {
      toast.error("Failed to save project");
    }
  };

  return (
    <div
      className="modal show fade d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <motion.div
        className="modal-dialog modal-dialog-centered"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">
              {project ? "Edit" : "Add"} Group Project
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-2">
              <label className="form-label">Title</label>
              <input
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Members (comma separated)</label>
              <input
                className="form-control"
                value={members}
                onChange={(e) => setMembers(e.target.value)}
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Notes</label>
              <textarea
                className="form-control"
                value={notes}
                rows="3"
                onChange={(e) => setNotes(e.target.value)}
              ></textarea>
            </div>

            <div className="mb-2">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option>Not Started</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-success">
              {project ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default GroupProjectModal;
