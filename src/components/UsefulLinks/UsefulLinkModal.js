import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const UsefulLinkModal = ({ link, onClose, onRefresh }) => {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("To Read");

  useEffect(() => {
    if (link) {
      setTitle(link.title || "");
      setUrl(link.url || "");
      setCategory(link.category || "");
      setNotes(link.notes || "");
      setStatus(link.status || "To Read");
    } else {
      setTitle("");
      setUrl("");
      setCategory("");
      setNotes("");
      setStatus("To Read");
    }
  }, [link]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { title, url, category, notes, status };

    try {
      if (link?._id) {
        await axiosPut({ url: `/api/links/${link._id}`, payload });
        toast.success("Link updated!");
      } else {
        await axiosPost({ url: "/api/links", payload });
        toast.success("Link added!");
      }
      onClose();
      onRefresh();
    } catch (err) {
      console.error("Submit error:", err);
      toast.error("Failed to save link");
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
            <h5 className="modal-title">{link ? "Edit" : "Add"} Link</h5>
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
              <label className="form-label">URL</label>
              <input
                className="form-control"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Category</label>
              <input
                className="form-control"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Notes</label>
              <textarea
                className="form-control"
                rows="3"
                value={notes}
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
                <option value="To Read">To Read</option>
                <option value="Read">Read</option>
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-success" type="submit">
              {link ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default UsefulLinkModal;
