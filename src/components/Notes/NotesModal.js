import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";

const NotesModal = ({ note, onClose, onRefresh ,showToast}) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [note]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { title, content };
      if (note) {
        await axiosPut({ url: `api/notes/${note._id}`, payload });
        showToast("Note updated successfully", "success");
      } else {
        await axiosPost({ url: "api/notes", payload });
        showToast("Note added successfully", "success");
      }
      onClose();
      onRefresh();
    } catch (err) {
      console.error("Save failed:", err);
    }
  };

  return (
    <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(3,1.5,2,0.5)" }} aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">{note ? "Edit Note" : "New Note"}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Content</label>
              <textarea className="form-control" value={content} onChange={(e) => setContent(e.target.value)} rows="4" required />
            </div>
          </div>
          <div className="modal-footer">
            <button type="submit" className="btn btn-dark">{note ? "Update" : "Create"}</button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NotesModal;
