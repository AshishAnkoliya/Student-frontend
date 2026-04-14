// src/components/Discussion/DiscussionList.js
import React, { useEffect, useState } from "react";
import { axiosDelete, axiosGet } from "../../utils/axios";
import DiscussionModal from "./DiscussionModal";
import ReplyModal from "./ReplyModal";
import ToastNotification from "../common/ToastNotification";

const DiscussionList = () => {
  const [discussions, setDiscussions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [selectedDiscussion, setSelectedDiscussion] = useState(null);

  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const showToast = (msg, type = "success") => {
    setToast({ show: true, message: msg, type });
  };

  const fetchDiscussions = async () => {
    try {
      const res = await axiosGet({ url: "api/discussions" });
      setDiscussions(res.data);
    } catch (err) {
      console.error("Failed to fetch discussions:", err);
    }
  };

  useEffect(() => {
    fetchDiscussions();
  }, []);

  const handleEdit = (discussion) => {
    setSelectedDiscussion(discussion);
    setShowModal(true);
  };

  const handleReply = (discussion) => {
    setSelectedDiscussion(discussion);
    setShowReplyModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await axiosDelete({ url: `api/discussions/${id}` });
      showToast("Discussion deleted", "success");
      fetchDiscussions();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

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
        <h3>🗣️ Peer Discussion Board</h3>
        <button className="btn btn-primary" onClick={() => {
          setSelectedDiscussion(null);
          setShowModal(true);
        }}>
          + Add Discussion
        </button>
      </div>

      <div className="row">
        {discussions.length === 0 && <p className="text-muted text-center">No discussions yet.</p>}

        {discussions.map((discussion) => (
          <div key={discussion._id} className="col-md-6 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5>{discussion.title}</h5>
                <p>{discussion.description}</p>
                <p className="text-muted mb-1">Posted by: {discussion.user}</p>
                <p className="small text-muted">
                  Replies: {discussion.replies?.length || 0}
                </p>
              </div>
              <div className="card-footer d-flex justify-content-end">
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(discussion)}>
                  Edit
                </button>
                <button className="btn btn-sm btn-outline-success me-2" onClick={() => handleReply(discussion)}>
                  View Replies
                </button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(discussion._id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <DiscussionModal
          discussion={selectedDiscussion}
          onClose={() => setShowModal(false)}
          onRefresh={fetchDiscussions}
          showToast={showToast}
        />
      )}

      {showReplyModal && (
        <ReplyModal
          discussion={selectedDiscussion}
          onClose={() => setShowReplyModal(false)}
          onRefresh={fetchDiscussions}
          showToast={showToast}
        />
      )}
    </div>
  );
};

export default DiscussionList;
