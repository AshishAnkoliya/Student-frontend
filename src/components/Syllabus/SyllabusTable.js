import React, { useEffect, useState } from "react";
import { axiosDelete, axiosGet } from "../../utils/axios";
import { toast } from "react-toastify";
import SyllabusModal from "./SyllabusModal";

const SyllabusTable = () => {
  const [entries, setEntries] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const fetchSyllabus = async () => {
    const res = await axiosGet({ url: "/api/syllabus" });
    setEntries(res.data);
  };

  useEffect(() => {
    fetchSyllabus();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      await axiosDelete({ url: `/api/syllabus/${id}` });
      toast.success("Deleted!");
      fetchSyllabus();
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>📖 Syllabus Tracker</h4>
        <button className="btn btn-primary" onClick={() => { setEditData(null); setOpenModal(true); }}>
          ➕ Add Entry
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Subject</th>
              <th>Topic</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Target Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((item, i) => (
              <tr key={item._id}>
                <td>{i + 1}</td>
                <td>{item.studentName}</td>
                <td>{item.subject}</td>
                <td>{item.topic}</td>
                <td>{item.status}</td>
                <td>{item.progress}%</td>
                <td>{new Date(item.targetDate).toLocaleDateString()}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => {
                      setEditData(item);
                      setOpenModal(true);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {openModal && (
        <SyllabusModal
          data={editData}
          onClose={() => setOpenModal(false)}
          onSuccess={fetchSyllabus}
        />
      )}
    </div>
  );
};

export default SyllabusTable;
