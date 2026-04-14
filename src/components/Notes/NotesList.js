import React, { useEffect, useState } from "react";
import NotesModal from "./NotesModal";
import { axiosDelete, axiosGet, axiosPatch } from "../../utils/axios";
import ToastNotification from "../common/ToastNotification"; // adjust path

const NotesList = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const showToast = (msg, type = "success") => {
    setToast({ show: true, message: msg, type });
  };

  const fetchNotes = async () => {
    try {
      const res = await axiosGet({ url: "api/notes" });
      const sorted = res.data.sort((a, b) => b.isPinned - a.isPinned); // pinned first
      setNotes(sorted);
    } catch (err) {
      console.error("Failed to fetch notes:", err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleEdit = (note) => {
    setSelectedNote(note);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await axiosDelete({ url: `api/notes/${id}` });
      showToast("Note deleted successfully.", "success");
      fetchNotes();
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
          variant="bar" // or "slide" or "bar"
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      <h2 className="text-center mb-4">📝 Notes</h2>
      <div className="text-center mb-3">
        <button className="btn btn-dark" onClick={() => {
          setSelectedNote(null);
          setShowModal(true);
        }}>
          ➕ Add New Note
        </button>
      </div>

      <div className="row">
        {notes.length === 0 && (
          <p className="text-center text-muted">No notes available.</p>
        )}
        {notes.map(note => (
          <div key={note._id} className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{note.title}</h5>
                <p className="card-text">{note.content}</p>
              </div>
              <div className="card-footer d-flex justify-content-between">
                <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(note)}>✏️ Edit</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(note._id)}>🗑️ Delete</button>
              </div>
              <button
                className={`btn btn-sm ${note.isPinned ? "btn-success" : "btn-outline-secondary"}`}
                onClick={async () => {
                  try {
                    await axiosPatch({ url: `api/notes/${note._id}/toggle-pin` });
                    fetchNotes();
                  } catch (err) {
                    console.error("Pin toggle failed", err);
                  }
                }}
                title={note.isPinned ? "Unpin Note" : "Pin Note"}
              >
                {note.isPinned ? "📌" : "📍"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <NotesModal
          note={selectedNote}
          onClose={() => setShowModal(false)}
          onRefresh={fetchNotes}
          showToast={showToast} // ✅ pass this function down
        />
      )}
    </div>
  );
};

export default NotesList;
