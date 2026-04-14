import React, { useEffect, useState } from "react";

const FlashcardModal = ({ card, onClose, onSave }) => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    if (card) {
      setQuestion(card.question);
      setAnswer(card.answer);
    } else {
      setQuestion("");
      setAnswer("");
    }
  }, [card]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ question, answer });
  };

  return (
    <div
      className="modal show fade d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      aria-modal="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">
              {card ? "Edit Flashcard" : "Add Flashcard"}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Question</label>
              <input
                className="form-control"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Answer</label>
              <textarea
                className="form-control"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={3}
                required
              />
            </div>
          </div>
          <div className="modal-footer">
            <button type="submit" className="btn btn-dark">
              {card ? "Update" : "Create"}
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

export default FlashcardModal;
