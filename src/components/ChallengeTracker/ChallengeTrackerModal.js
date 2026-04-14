import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const ChallengeTrackerModal = ({ challenge, onClose, onRefresh }) => {
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [durationDays, setDurationDays] = useState(30);

  useEffect(() => {
    if (challenge) {
      setTitle(challenge.title);
      setStartDate(challenge.startDate.split("T")[0]);
      setDurationDays(challenge.durationDays);
    } else {
      setTitle("");
      setStartDate("");
      setDurationDays(30);
    }
  }, [challenge]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { title, startDate, durationDays };

    try {
      if (challenge?._id) {
        await axiosPut({
          url: `/api/challenges/${challenge._id}`,
          payload,
        });
        toast.success("Challenge updated");
      } else {
        await axiosPost({
          url: "/api/challenges",
          payload,
        });
        toast.success("Challenge created");
      }
      onClose();
      onRefresh();
    } catch (err) {
      toast.error("Failed to save challenge");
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
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">
              {challenge ? "Edit" : "New"} Challenge
            </h5>
            <button className="btn-close" type="button" onClick={onClose}></button>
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
              <label className="form-label">Start Date</label>
              <input
                type="date"
                className="form-control"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
            <div className="mb-2">
              <label className="form-label">Duration (Days)</label>
              <input
                type="number"
                className="form-control"
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                min={1}
              />
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose} type="button">
              Cancel
            </button>
            <button className="btn btn-success" type="submit">
              {challenge ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ChallengeTrackerModal;
