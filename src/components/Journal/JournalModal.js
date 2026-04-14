import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";

const moods = ["Happy", "Neutral", "Sad"];

const JournalModal = ({ journal, onClose, onRefresh, showToast }) => {
  const [title, setTitle] = useState("");
  const [entry, setEntry] = useState("");
  const [mood, setMood] = useState("Neutral");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (journal) {
      setTitle(journal.title);
      setEntry(journal.entry);
      setMood(journal.mood || "Neutral");
      setTags(journal.tags?.join(", ") || "");
    } else {
      setTitle("");
      setEntry("");
      setMood("Neutral");
      setTags("");
    }
  }, [journal]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title,
      entry,
      mood,
      tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
    };
    try {
      if (journal) {
        await axiosPut({ url: `api/journals/${journal._id}`, payload });
        showToast("Entry updated", "success");
      } else {
        await axiosPost({ url: "api/journals", payload });
        showToast("Entry added", "success");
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
            <h5 className="modal-title">{journal ? "Edit Entry" : "New Entry"}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-2">
              <label className="form-label">Title</label>
              <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div className="mb-2">
              <label className="form-label">Entry</label>
              <textarea className="form-control" value={entry} onChange={(e) => setEntry(e.target.value)} rows="5" required />
            </div>
            <div className="mb-2">
              <label className="form-label">Mood</label>
              <select className="form-select" value={mood} onChange={(e) => setMood(e.target.value)}>
                {moods.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div className="mb-2">
              <label className="form-label">Tags (comma separated)</label>
              <input className="form-control" value={tags} onChange={(e) => setTags(e.target.value)} />
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-dark" type="submit">{journal ? "Update" : "Create"}</button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JournalModal;
