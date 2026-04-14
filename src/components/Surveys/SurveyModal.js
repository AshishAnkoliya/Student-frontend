import React, { useState } from "react";
import { axiosPost } from "../../utils/axios";

const SurveyModal = ({ survey, onClose, onSubmitted }) => {
  const [answers, setAnswers] = useState({}); // { 0: ["opt1", "opt2"] }

  const handleCheckbox = (qIndex, option) => {
    const selected = answers[qIndex] || [];
    if (selected.includes(option)) {
      setAnswers({
        ...answers,
        [qIndex]: selected.filter((opt) => opt !== option),
      });
    } else {
      setAnswers({
        ...answers,
        [qIndex]: [...selected, option],
      });
    }
  };

  const handleSubmit = async () => {
    try {
      await axiosPost({
        url: `/api/surveys/${survey._id}/submit`,
        payload: { answers },
      });
      alert("Survey submitted!");
      onSubmitted(); // refresh survey list
      onClose();
    } catch (err) {
      console.error("Submit error:", err);
      alert("Failed to submit survey.");
    }
  };

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{survey.title}</h5>
            <button onClick={onClose} className="btn-close"></button>
          </div>
          <div className="modal-body">
            {survey.questions.map((q, idx) => (
              <div key={idx} className="mb-4">
                <strong>{q.questionText}</strong>
                {q.options.map((opt, optIdx) => (
                  <div key={optIdx} className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id={`q${idx}-opt${optIdx}`}
                      checked={(answers[idx] || []).includes(opt)}
                      onChange={() => handleCheckbox(idx, opt)}
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`q${idx}-opt${optIdx}`}
                    >
                      {opt}
                    </label>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="modal-footer">
            <button onClick={handleSubmit} className="btn btn-primary">
              Submit
            </button>
            <button onClick={onClose} className="btn btn-secondary">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurveyModal;
