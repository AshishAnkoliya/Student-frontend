import React, { useEffect, useState } from "react";
import { axiosDelete, axiosGet } from "../../utils/axios";
import AnnouncementModal from "../../components/Announcements/AnnouncementModal";
import { toast } from "react-toastify";

const AnnouncementList = () => {
    const [announcements, setAnnouncements] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const fetchAnnouncements = async () => {
        try {
            const res = await axiosGet({ url: "/api/announcements" });
            setAnnouncements(res.data);
        } catch {
            toast.error("Failed to load announcements");
        }
    };

    useEffect(() => {
        fetchAnnouncements();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Delete this announcement?")) {
            try {
                await axiosDelete({url : `/api/announcements/${id}`});
                toast.success("Deleted successfully");
                fetchAnnouncements();
            } catch {
                toast.error("Failed to delete");
            }
        }
    };

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="m-0">📢 Announcements</h4>
                <button className="btn btn-dark" onClick={() => setShowModal(true)}>+ Add</button>
            </div>

            <div className="table-responsive">
                <table className="table table-bordered table-striped">
                    <thead className="table-light">
                        <tr>
                            <th>Title</th>
                            <th>Message</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.isArray(announcements) && announcements.map((item) => (
                            <tr key={item._id}>
                                <td className="text-truncate">{item.title}</td>
                                <td className="text-truncate">{item.message}</td>
                                <td className="text-truncate">{new Date(item.date).toLocaleDateString()}</td>
                                <td className="text-truncate">
                                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item._id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {announcements.length === 0 && (
                            <tr><td colSpan="4" className="text-center">No announcements yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <AnnouncementModal
                    onClose={() => setShowModal(false)}
                    onRefresh={fetchAnnouncements}
                />
            )}
        </div>
    );
};

export default AnnouncementList;
