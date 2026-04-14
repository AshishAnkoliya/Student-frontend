import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";

const ResourceModal = ({ resource, onClose, onRefresh }) => {
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("To Read");

  useEffect(() => {
    if (resource) {
      setTitle(resource.title);
      setLink(resource.link);
      setCategory(resource.category);
      setNotes(resource.notes);
      setStatus(resource.status);
    } else {
      setTitle("");
      setLink("");
      setCategory("");
      setNotes("");
      setStatus("To Read");
    }
  }, [resource]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { title, link, category, notes, status };
      if (resource) {
        await axiosPut({ url: `api/resources/${resource._id}`, payload });
      } else {
        await axiosPost({ url: "api/resources", payload });
      }
      onClose();
      onRefresh();
    } catch (err) {
      console.error("Save failed:", err);
    }
  };

  return (
    <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">{resource ? "Edit Resource" : "Add Resource"}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Link</label>
              <input type="url" className="form-control" value={link} onChange={(e) => setLink(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <input className="form-control" value={category} onChange={(e) => setCategory(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Notes</label>
              <textarea className="form-control" rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Status</label>
              <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="To Read">To Read</option>
                <option value="Read">Read</option>
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button type="submit" className="btn btn-dark">{resource ? "Update" : "Create"}</button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResourceModal;
