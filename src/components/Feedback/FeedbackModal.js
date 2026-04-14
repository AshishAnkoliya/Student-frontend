import React, { useState, useRef, useEffect } from "react";
import { axiosPost } from "../../utils/axios";
import * as bootstrap from "bootstrap";

const FeedbackModal = ({ appointmentId, studentName, onFeedbackSubmitted }) => {
  const modalRef = useRef();
  const modalInstanceRef = useRef(null);

  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (modalRef.current) {
      modalInstanceRef.current = new bootstrap.Modal(modalRef.current);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      await axiosPost({
        url: "/api/feedbacks",
        payload: {
          appointmentId,
          studentName,
          rating,
          comment,
        },
      });
      
      setSuccessMessage("✅ Feedback submitted!");
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);

      modalInstanceRef.current?.hide();

      setRating("");
      setComment("");
      onFeedbackSubmitted?.();
    } catch (error) {
      console.error("Feedback error:", error?.response);
      alert(error?.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ✅ Floating Success Box */}
      {showSuccess && (
        <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 2000 }}>
          <div className="alert alert-success shadow rounded" role="alert">
            {successMessage}
          </div>
        </div>
      )}

      {/* ✅ Modal */}
      <div
        className="modal fade"
        id={`feedbackModal-${appointmentId}`}
        ref={modalRef}
        tabIndex="-1"
        aria-labelledby="feedbackModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <form onSubmit={handleSubmit} className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Submit Feedback</h5>
              <button type="button" className="btn-close" onClick={() => modalInstanceRef.current?.hide()} />
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label>Rating</label>
                <select
                  className="form-select"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  required
                >
                  <option value="">Select rating</option>
                  {[1, 2, 3, 4, 5].map((r) => (
                    <option key={r} value={r}>
                      {r} Star{r > 1 && "s"}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label>Comment</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                ></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button type="submit" className="btn btn-success" disabled={loading}>
                {loading ? "Submitting..." : "Submit"}
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => modalInstanceRef.current?.hide()}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default FeedbackModal;
