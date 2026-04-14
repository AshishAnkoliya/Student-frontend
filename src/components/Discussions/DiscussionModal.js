// src/components/Discussion/DiscussionModal.js
import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";

const DiscussionModal = ({ discussion, onClose, onRefresh, showToast }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [user, setUser] = useState("");

  useEffect(() => {
    if (discussion) {
      setTitle(discussion.title);
      setDescription(discussion.description);
      setUser(discussion.user);
    } else {
      setTitle("");
      setDescription("");
      setUser("");
    }
  }, [discussion]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { title, description, user };

    try {
      if (discussion) {
        await axiosPut({ url: `api/discussions/${discussion._id}`, payload });
        showToast("Discussion updated", "success");
      } else {
        await axiosPost({ url: "api/discussions", payload });
        showToast("Discussion added", "success");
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
            <h5 className="modal-title">{discussion ? "Edit Discussion" : "New Discussion"}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <input
              className="form-control mb-3"
              placeholder="Your Name"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              required
            />
            <input
              className="form-control mb-3"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <textarea
              className="form-control mb-3"
              placeholder="Description"
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="modal-footer">
            <button className="btn btn-dark" type="submit">{discussion ? "Update" : "Create"}</button>
            <button className="btn btn-secondary" onClick={onClose} type="button">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DiscussionModal;
