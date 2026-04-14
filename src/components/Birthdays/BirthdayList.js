import React, { useCallback, useEffect, useState } from "react";
import { axiosDelete, axiosGet } from "../../utils/axios";
import { toast } from "react-toastify";
import BirthdayModal from "./BirthdayModal";

const BirthdayList = () => {
    const [birthdays, setBirthdays] = useState([]);
    const [selected, setSelected] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [filtered, setFiltered] = useState([]);
    const [filterMonth, setFilterMonth] = useState(false);

    const fetchBirthdays = useCallback(async () => {
        try {
            const res = await axiosGet({ url: "/api/birthdays" });
            setBirthdays(res.data);
            applyFilter(res.data, filterMonth);
        } catch (err) {
            toast.error("Failed to fetch birthdays");
        }
    },[filterMonth]);

    const applyFilter = (data, filterByMonth) => {
        if (filterByMonth) {
            const currentMonth = new Date().getMonth() + 1;
            const filteredData = data.filter((b) => {
                const birthMonth = new Date(b.birthDate).getMonth() + 1;
                return birthMonth === currentMonth;
            });
            setFiltered(filteredData);
        } else {
            setFiltered(data);
        }
    };
    const handleToggleFilter = () => {
        const newState = !filterMonth;
        setFilterMonth(newState);
        applyFilter(birthdays, newState);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure to delete this entry?")) {
            try {
                await axiosDelete({ url: `/api/birthdays/${id}` });
                toast.success("Deleted successfully");
                fetchBirthdays();
            } catch {
                toast.error("Delete failed");
            }
        }
    };

    useEffect(() => {
        fetchBirthdays();
    }, [fetchBirthdays]);

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="m-0">🎂 Birthday Reminders</h4>
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-secondary" onClick={handleToggleFilter}>
                        {filterMonth ? "🔁 Show All" : "📅 This Month Only"}
                    </button>
                    <button className="btn btn-dark" onClick={() => { setSelected(null); setShowModal(true); }}>
                        + Add Birthday
                    </button>
                </div>
            </div>
            {/* 
            <div className="table-responsive">
                <table className="table table-bordered table-striped">
                    <thead className="table-light">
                        <tr>
                            <th>Student Name</th>
                            <th>Birth Date</th>
                            <th>Notes</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.isArray(birthdays) && birthdays.length > 0 ? (
                            birthdays.map((b) => (
                                <tr key={b._id}>
                                    <td>{b.studentName}</td>
                                    <td>{b.birthDate?.split("T")[0]}</td>
                                    <td>{b.notes}</td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-primary me-2"
                                            onClick={() => {
                                                setSelected(b);
                                                setShowModal(true);
                                            }}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => handleDelete(b._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="text-center">
                                    No birthdays added
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div> */}

            <div className="table-responsive">
                <table className="table table-bordered table-striped">
                    <thead className="table-light">
                        <tr>
                            <th>Student Name</th>
                            <th>Birth Date</th>
                            <th>Notes</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length > 0 ? (
                            filtered.map((b) => (
                                <tr key={b._id}>
                                    <td>{b.studentName}</td>
                                    <td>{b.birthDate?.split("T")[0]}</td>
                                    <td>{b.notes}</td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-primary me-2"
                                            onClick={() => {
                                                setSelected(b);
                                                setShowModal(true);
                                            }}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => handleDelete(b._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="text-center">
                                    No birthdays {filterMonth ? "this month" : "yet"}.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <BirthdayModal
                    birthday={selected}
                    onClose={() => setShowModal(false)}
                    onRefresh={fetchBirthdays}
                />
            )}
        </div>
    );
};

export default BirthdayList;
