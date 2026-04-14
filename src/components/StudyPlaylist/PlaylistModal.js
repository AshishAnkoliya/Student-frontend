import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";
import { toast } from "react-toastify";

const PlaylistModal = ({ video, onClose, onRefresh }) => {
  const [title, setTitle] = useState("");
  const [videoLink, setVideoLink] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (video) {
      setTitle(video.title || "");
      setVideoLink(video.videoLink || "");
      setDescription(video.description || "");
      setSubject(video.subject || "");
      setTags((video.tags || []).join(", "));
    } else {
      setTitle("");
      setVideoLink("");
      setDescription("");
      setSubject("");
      setTags("");
    }
  }, [video]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title,
      videoLink,
      description,
      subject,
      tags: tags.split(",").map(tag => tag.trim()).filter(Boolean),
    };

    try {
      if (video?._id) {
        await axiosPut({ url: `/api/study-playlist/${video._id}`, payload });
        toast.success("Video updated!");
      } else {
        await axiosPost({ url: "/api/study-playlist", payload });
        toast.success("Video added!");
      }
      onClose();
      onRefresh();
    } catch (err) {
      toast.error("Failed to save video");
    }
  };

  return (
    <div
      className="modal show fade d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">{video ? "Edit" : "Add"} Study Video</h5>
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
              <label className="form-label">Video Link</label>
              <input
                type="url"
                className="form-control"
                value={videoLink}
                onChange={(e) => setVideoLink(e.target.value)}
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Subject</label>
              <input
                className="form-control"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            <div className="mb-2">
              <label className="form-label">Tags (comma-separated)</label>
              <input
                className="form-control"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-success">
              {video ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlaylistModal;
