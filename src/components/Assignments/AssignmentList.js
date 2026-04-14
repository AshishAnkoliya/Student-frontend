import React, { useEffect, useState } from "react";
import { axiosGet, axiosDelete } from "../../utils/axios";
import AssignmentModal from "./AssignmentModal";

const AssignmentList = () => {
  const [assignments, setAssignments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const fetchAssignments = async () => {
    const res = await axiosGet({ url: "/api/assignments" });
    setAssignments(res.data);
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const handleEdit = (assignment) => {
    setSelectedAssignment(assignment);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    await axiosDelete({ url: `/api/assignments/${id}` });
    fetchAssignments();
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">📋 Assignment Submission Manager</h2>

      <div className="mb-4 text-end mt-4">
        <button
          className="btn btn-outline-dark"
          onClick={() => {
            setSelectedAssignment(null);
            setShowModal(true);
          }}
        >
          ➕ Add Assignment
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th>Subject</th>
              <th>Title</th>
              <th>Description</th>
              <th>Due Date</th>
              <th>Status</th>
              <th style={{ width: "140px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((item) => (
              <tr key={item._id}>
                <td>{item.subject}</td>
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td>{new Date(item.dueDate).toLocaleDateString()}</td>
                <td>
                  {item.submitted ? (
                    <span className="badge bg-success p-2">✅ Submitted</span>
                  ) : (
                    <span className="badge bg-warning text-dark p-2">⏳ Pending</span>
                  )}
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => handleEdit(item)}
                  >
                    ✏️
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(item._id)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <AssignmentModal
          assignment={selectedAssignment}
          onClose={() => setShowModal(false)}
          onRefresh={fetchAssignments}
        />
      )}
    </div>
  );
};

export default AssignmentList;
