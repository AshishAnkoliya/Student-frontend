import React, { useState } from "react";
import { axiosPost } from "../../utils/axios";
import { toast } from "react-toastify";

const AnnouncementModal = ({ onClose, onRefresh }) => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { title, message };
      await axiosPost({ url: "/api/announcements",payload });
      toast.success("Announcement added!");
      onRefresh();
      onClose();
    } catch {
      toast.error("Add failed");
    }
  };

  return (
    <div className="modal show fade d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">Add Announcement</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <input
              className="form-control mb-2"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <textarea
              className="form-control"
              placeholder="Message"
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" type="button" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" type="submit">Post</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AnnouncementModal;
