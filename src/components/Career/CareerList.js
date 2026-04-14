import React, { useEffect, useState } from "react";
import { axiosDelete, axiosGet } from "../../utils/axios";
import CareerModal from "./CareerModal";
import { toast } from "react-toastify";

const CareerList = () => {
  const [careers, setCareers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  
  useEffect(() => {
    fetchCareers();
  }, []);

  const fetchCareers = async () => {
    try {
      const res = await axiosGet({url : "/api/careers"});
      setCareers(res.data);
    } catch (err) {
      toast.error("Failed to fetch careers");
    }
  };


  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete this entry?")) {
      try {
        await axiosDelete({url : `/api/careers/${id}`});
        toast.success("Deleted successfully");
        fetchCareers();
      } catch {
        toast.error("Delete failed");
      }
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="m-0">🧭 Career Exploration Tracker</h4>
        <button className="btn btn-dark" onClick={() => { setSelected(null); setShowModal(true); }}>
          + Add Career
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-striped table-success">
          <thead className="table-info">
            <tr>
              <th className="text-truncate">Student</th>
              <th className="text-truncate">Career Title</th>
              <th className="text-truncate">Field</th>
              <th className="text-truncate">Interest</th>
              <th className="text-truncate">Status</th>
              <th className="text-truncate">Target Date</th>
              <th className="text-truncate">Notes</th>
              <th className="text-truncate">Action</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(careers) && careers.map((item) => (
              <tr key={item._id}>
                <td className="text-truncate">{item.studentName}</td>
                <td className="text-truncate">{item.careerTitle}</td>
                <td className="text-truncate">{item.field}</td>
                <td className="text-truncate">{item.interestLevel}</td>
                <td className="text-truncate">{item.explorationStatus}</td>
                <td className="text-truncate">{item.targetCareerDate?.split("T")[0]}</td>
                <td className="text-truncate">{item.notes}</td>
                <td className="d-flex">
                  <button className="btn btn-sm btn-primary me-2" onClick={() => { setSelected(item); setShowModal(true); }}>
                    Edit
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {careers.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center">No careers added</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <CareerModal
          career={selected}
          onClose={() => setShowModal(false)}
          onRefresh={fetchCareers}
        />
      )}
    </div>
  );
};

export default CareerList;
