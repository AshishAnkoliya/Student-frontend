import React, { useEffect, useState } from "react";
import AttendanceModal from "./AttendanceModal";
import { axiosGet } from "../../utils/axios";
import ToastNotification from "../common/ToastNotification";

const AttendanceList = () => {
  const [records, setRecords] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const showToast = (msg, type = "success") => {
    setToast({ show: true, message: msg, type });
  };

  const fetchRecords = async () => {
    try {
      const res = await axiosGet({ url: "api/attendance" });
      setRecords(res.data);
    } catch (err) {
      console.error("Fetch failed:", err);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  return (
    <div className="container my-5">
      {toast.show && (
        <ToastNotification
          message={toast.message}
          type={toast.type}
          variant="bar"
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}

      <h2 className="text-center mb-4">📋 Attendance Tracker</h2>
      <div className="text-center mb-3">
        <button
          className="btn btn-dark"
          onClick={() => setShowModal(true)}
        >
          ➕ Mark Attendance
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered text-center align-middle">
          <thead className="table-light">
            <tr>
              <th>Student Name</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 && (
              <tr>
                <td colSpan="3" className="text-muted">No attendance records.</td>
              </tr>
            )}
            {records.map((record) => (
              <tr key={record._id}>
                <td>{record.studentName}</td>
                <td>{record.date}</td>
                <td className={record.status === "Present" ? "text-success" : "text-danger"}>
                  {record.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <AttendanceModal
          attendance={null}
          onClose={() => setShowModal(false)}
          onRefresh={fetchRecords}
          showToast={showToast}
        />
      )}
    </div>
  );
};

export default AttendanceList;
