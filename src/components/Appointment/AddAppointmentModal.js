import React, { useState, useRef, useEffect } from "react";
import { axiosPost } from "../../utils/axios";
import * as bootstrap from "bootstrap";

const AddAppointmentModal = ({ refreshAppointments }) => {
  const modalRef = useRef(null);
  const modalInstanceRef = useRef(null);

  const [form, setForm] = useState({
    student: "",
    staff: "",
    type: "",
    format: "",
    date: "",
    time: "",
    status: "Requested",
  });

  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (modalRef.current) {
      modalInstanceRef.current = new bootstrap.Modal(modalRef.current, {
        backdrop: "static",
        keyboard: false,
      });
    }
  }, []);

  const openModal = () => {
    modalInstanceRef.current?.show();
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      await axiosPost({
        url: "/api/appointments",
        payload: form,
      });

      alert('✅ Appointment added successfully!');
      setSuccessMessage("✅ Appointment added successfully!");
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);

      setForm({
        student: "",
        staff: "",
        type: "",
        format: "",
        date: "",
        time: "",
        status: "Requested",
      });

      refreshAppointments?.();

      modalInstanceRef.current?.hide();
    } catch (error) {
      console.error("Error submitting appointment:", error);
      alert(error?.response?.data?.message || "Failed to submit.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating success box */}
      {showSuccess && (
        <div
          className="position-fixed top-0 end-0 p-3"
          style={{ zIndex: 1055 }}
        >
          <div className="alert alert-success shadow rounded" role="alert">
            {successMessage}
          </div>
        </div>
      )}

      {/* Button to open modal */}
      <div className="text-center mt-4 mb-3">
        <button className="btn btn-primary mb-3" onClick={openModal}>
          + Add Appointment
        </button>
      </div>

      {/* Modal */}
      <div
        className="modal fade"
        id="addAppointmentModal"
        ref={modalRef}
        tabIndex="-1"
        aria-labelledby="addAppointmentModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <form onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title" id="addAppointmentModalLabel">
                  Create Appointment
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => modalInstanceRef.current?.hide()}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body row g-3 px-4">
                <div className="col-md-6">
                  <input
                    type="text"
                    name="student"
                    placeholder="Student Name"
                    value={form.student}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    name="staff"
                    placeholder="Staff Name"
                    value={form.staff}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                <div className="col-md-6">
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="Academic">Academic</option>
                    <option value="Job">Job</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <select
                    name="format"
                    value={form.format}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select Format</option>
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => modalInstanceRef.current?.hide()}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddAppointmentModal;
