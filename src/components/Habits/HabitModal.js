import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";

const HabitModal = ({ habit, onClose, onRefresh }) => {
  const [title, setTitle] = useState("");
  const [icon, setIcon] = useState("🔥");
  const [frequency, setFrequency] = useState("daily");

  useEffect(() => {
    if (habit) {
      setTitle(habit.title);
      setIcon(habit.icon || "🔥");
      setFrequency(habit.frequency || "daily");
    } else {
      setTitle("");
      setIcon("🔥");
      setFrequency("daily");
    }
  }, [habit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { title, icon, frequency };

    if (habit) {
      await axiosPut({ url: `api/habits/${habit._id}`, payload });
    } else {
      await axiosPost({ url: "api/habits", payload });
    }

    onClose();
    onRefresh();
  };

  return (
    <div className="modal show fade d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">{habit ? "Edit Habit" : "New Habit"}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Habit Title</label>
              <input
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Icon (Emoji)</label>
              <input
                className="form-control"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                maxLength={2}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Frequency</label>
              <select
                className="form-select"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="submit" className="btn btn-dark">
              {habit ? "Update" : "Create"}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HabitModal;
