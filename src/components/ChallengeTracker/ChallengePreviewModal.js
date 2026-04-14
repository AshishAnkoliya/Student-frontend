import React from "react";
import "./ChallengeModal.css"; // Ensure modal styles are loaded

const ChallengePreviewModal = ({ challenge, onClose }) => {
  if (!challenge) return null;

  const { remainingDays, stats } = getChallengeStatus(challenge);

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2 className="text-xl font-bold mb-4">{challenge.title}</h2>
        <p className="text-sm text-gray-600">📅 Start Date: {new Date(challenge.startDate).toDateString()}</p>
        <p className="text-sm text-gray-600">📈 Total Days: {challenge.durationDays}</p>

        <div className="my-4 p-3 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 rounded-md">
          {remainingDays === 0 ? (
            <strong>🎉 Challenge completed!</strong>
          ) : (
            <strong>⏳ {remainingDays} days remaining</strong>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
          <div className="bg-green-100 p-2 rounded shadow">✅ Done: {stats.Done}</div>
          <div className="bg-red-100 p-2 rounded shadow">❌ Missed: {stats.Missed}</div>
          <div className="bg-blue-100 p-2 rounded shadow">⏳ Pending: {stats.Pending}</div>
          <div className="bg-gray-200 p-2 rounded shadow">⏭ Skipped: {stats.Skipped}</div>
        </div>

        <div className="mt-6 d-flex justify-content-end mt-3    ">
          <button onClick={onClose} className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const getChallengeStatus = (challenge) => {
  const today = new Date();
  const endDate = new Date(challenge.startDate);
  endDate.setDate(endDate.getDate() + challenge.durationDays - 1);

  const remainingDays = Math.max(0, Math.ceil((endDate - today) / (1000 * 60 * 60 * 24)));

  const stats = {
    Done: 0,
    Missed: 0,
    Skipped: 0,
    Pending: 0,
  };

  challenge.days.forEach((day) => {
    stats[day.status] += 1;
  });

  return { remainingDays, stats };
};

export default ChallengePreviewModal;
