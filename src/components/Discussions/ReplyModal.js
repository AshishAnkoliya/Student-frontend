// src/components/Discussion/ReplyModal.js
import React, { useState } from "react";
import { axiosPost } from "../../utils/axios";

const ReplyModal = ({ discussion, onClose, onRefresh, showToast }) => {
  const [text, setText] = useState("");
  const [user, setUser] = useState("");

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    const payload = { text, user };
    try {
      await axiosPost({ url: `api/discussions/${discussion._id}/reply`, payload });
      showToast("Reply submitted", "success");
      setText("");
      setUser("");
      onRefresh();
      onClose();
    } catch (err) {
      console.error("Reply failed:", err);
    }
  };

  return (
    <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Replies to: {discussion.title}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            {discussion.replies?.length === 0 && <p className="text-muted">No replies yet.</p>}
            {discussion.replies?.map((reply, idx) => (
              <div key={idx} className="mb-3 border-bottom pb-2">
                <p className="fw-bold mb-1">{reply.user}</p>
                <p className="mb-1">{reply.text}</p>
                <small className="text-muted">{new Date(reply.createdAt).toLocaleString()}</small>
              </div>
            ))}
            <form onSubmit={handleReplySubmit}>
              <input
                className="form-control mb-2"
                placeholder="Your Name"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                required
              />
              <textarea
                className="form-control mb-2"
                placeholder="Write your reply..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows="3"
                required
              />
              <div className="d-flex justify-content-end">
                <button className="btn btn-dark" type="submit">Submit Reply</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReplyModal;
