import React, { useEffect, useState } from "react";
import { axiosDelete, axiosGet } from "../../utils/axios";
import ResourceModal from "./ResourceModal";
import ToastNotification from "../common/ToastNotification";

const ResourceList = () => {
    const [resources, setResources] = useState([]);
    const [selectedResource, setSelectedResource] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const [toast, setToast] = useState({ show: false, message: "", type: "success" });

    const showToast = (msg, type = "success") => {
        setToast({ show: true, message: msg, type });
    };

    const fetchResources = async () => {
        try {
            const res = await axiosGet({ url: "api/resources" });
            setResources(res.data);
        } catch (err) {
            console.error("Failed to fetch resources:", err);
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const handleEdit = (res) => {
        setSelectedResource(res);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        try {
            await axiosDelete({ url: `api/resources/${id}` });
            showToast("Resources deleted successfully.", "success");
            fetchResources();
        } catch (err) {
            console.error("Failed to delete resource:", err);
        }
    };

    return (
        <div className="container my-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                {toast.show && (
                    <ToastNotification
                        message={toast.message}
                        type={toast.type}
                        variant="bar" // or "slide" or "bar"
                        onClose={() => setToast({ ...toast, show: false })}
                    />
                )}
                <h2>📚 Learning Resource Library</h2>
                <button className="btn btn-dark" onClick={() => {
                    setSelectedResource(null);
                    setShowModal(true);
                }}>
                    ➕ Add Resource
                </button>
            </div>

            <div className="row">
                {resources.length === 0 && <p className="text-muted text-center">No resources yet.</p>}
                {resources.map((res) => (
                    <div className="col-md-4 mb-3" key={res._id}>
                        <div className="card shadow-sm h-100">
                            <div className="card-body">
                                <h5 className="card-title">{res.title}</h5>
                                <p className="card-text">{res.notes}</p>
                                <p>
                                    <strong>Category:</strong> {res.category}<br />
                                    <strong>Status:</strong> {res.status}
                                </p>
                                <a href={res.link} target="_blank" rel="noreferrer">🔗 Open Resource</a>
                            </div>
                            <div className="card-footer d-flex justify-content-between">
                                <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(res)}>✏️ Edit</button>
                                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(res._id)}>🗑️ Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <ResourceModal
                    resource={selectedResource}
                    onClose={() => setShowModal(false)}
                    onRefresh={fetchResources}
                />
            )}
        </div>
    );
};

export default ResourceList;
