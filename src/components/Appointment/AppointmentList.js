import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAppointments, updateAppointmentStatus } from "../../redux/actions/appointmentActions";
import AddAppointmentModal from "./AddAppointmentModal";
import * as bootstrap from "bootstrap";
import FeedbackModal from "../Feedback/FeedbackModal";

const AppointmentList = () => {
  const dispatch = useDispatch();
  const { loading, data, error } = useSelector((state) => state.appointment);

  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // Fetch appointments on mount
  useEffect(() => {
    dispatch(fetchAppointments());
  }, [dispatch]);

  const handleStatusUpdate = (id, newStatus) => {
    dispatch(updateAppointmentStatus(id, newStatus));
  };

  const handleView = (appointment) => {
    setSelectedAppointment(appointment);
    const modal = new bootstrap.Modal(document.getElementById("viewModal"));
    modal.show();
  };

  const refreshAppointments = () => {
    dispatch(fetchAppointments());
  };

  if (loading) return <p className="text-center mt-4">Loading appointments...</p>;
  if (error) return <p className="text-center text-danger mt-4">Error: {error}</p>;

  return (
    <>
      <div className="container py-4">
        <h2 className="text-center mb-4">Appointment Management</h2>

        <AddAppointmentModal refreshAppointments={refreshAppointments} />

        <div className="table-responsive bg-white rounded shadow border p-3">
          <table className="table table-bordered table-hover text-center">
            <thead className="table-dark">
              <tr>
                <th>No</th>
                <th>Student</th>
                <th>Staff</th>
                <th>Type</th>
                <th>Format</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th colSpan="2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((a, i) => (
                  <tr key={a._id}>
                    <td>{i + 1}</td>
                    <td>{a.student}</td>
                    <td>{a.staff}</td>
                    <td>{a.type}</td>
                    <td>{a.format}</td>
                    <td>{a.date}</td>
                    <td>{a.time}</td>
                    <td
                      className={`fw-bold ${a.status === "Approved"
                        ? "text-success"
                        : a.status === "Cancelled"
                          ? "text-danger"
                          : "text-warning"
                        }`}
                    >
                      {a.status}
                    </td>
                    <td>
                      {a.status === "Requested" && (
                        <button
                          onClick={() => handleStatusUpdate(a._id, "Approved")}
                          className="btn btn-sm btn-success"
                        >
                          Approve
                        </button>
                      )}
                      {/* {a.status === "Approved" && (
                        <button
                          onClick={() => handleStatusUpdate(a._id, "Cancelled")}
                          className="btn btn-sm btn-danger"
                        >
                          Cancel
                        </button>
                      )} */}
                      {a.status === "Approved" && (
                        <>
                          <button
                            className="btn btn-sm btn-warning"
                            data-bs-toggle="modal"
                            data-bs-target={`#feedbackModal-${a._id}`}
                          >
                            Give Feedback
                          </button>

                          <FeedbackModal
                            appointmentId={a._id}
                            studentName={a.student}  // ✅ pass this
                            onFeedbackSubmitted={refreshAppointments}
                          />
                        </>
                      )}
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => handleView(a)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="text-center text-muted">
                    No appointments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* View Modal */}
        <div
          className="modal fade"
          id="viewModal"
          tabIndex="-1"
          aria-labelledby="viewModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="viewModalLabel">
                  Appointment Details
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                {selectedAppointment ? (
                  <>
                    <p><strong>Student:</strong> {selectedAppointment.student}</p>
                    <p><strong>Staff:</strong> {selectedAppointment.staff}</p>
                    <p><strong>Type:</strong> {selectedAppointment.type}</p>
                    <p><strong>Format:</strong> {selectedAppointment.format}</p>
                    <p><strong>Date:</strong> {selectedAppointment.date}</p>
                    <p><strong>Time:</strong> {selectedAppointment.time}</p>
                    <p><strong>Status:</strong> {selectedAppointment.status}</p>
                  </>
                ) : (
                  <p>Loading...</p>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AppointmentList;
