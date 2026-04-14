import React, { useEffect, useState } from "react";
import { axiosPost, axiosPut } from "../../utils/axios";
import { toast } from "react-toastify";

const BirthdayModal = ({ birthday, onClose, onRefresh }) => {
  const [studentName, setStudentName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (birthday) {
      setStudentName(birthday.studentName || "");
      setBirthDate(birthday.birthDate?.split("T")[0] || "");
      setNotes(birthday.notes || "");
    } else {
      setStudentName("");
      setBirthDate("");
      setNotes("");
    }
  }, [birthday]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { studentName, birthDate, notes };
      if (birthday?._id) {
        await axiosPut({ url: `/api/birthdays/${birthday._id}`,payload });
        toast.success("Birthday updated!");
      } else {
        await axiosPost({ url: "/api/birthdays",payload });
        toast.success("Birthday added!");
      }
      onClose();
      onRefresh();
    } catch (err) {
      console.error("Submit error:", err);
      toast.error("Failed to save birthday");
    }
  };

  return (
    <div
      className="modal show fade d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">{birthday ? "Edit" : "Add"} Birthday</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-2">
              <label className="form-label">Student Name</label>
              <input
                className="form-control"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Birth Date</label>
              <input
                type="date"
                className="form-control"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                required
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
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-success" type="submit">
              {birthday ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BirthdayModal;
