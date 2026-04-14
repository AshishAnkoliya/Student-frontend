import React, { useCallback, useEffect, useState } from "react";
import { axiosDelete, axiosGet, axiosPut } from "../../utils/axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import UsefulLinkModal from "./UsefulLinkModal";

const UsefulLinksList = () => {
  const [links, setLinks] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("All");

  const fetchLinks = useCallback(async () => {
    try {
      const res = await axiosGet({ url: "/api/links" });
      setLinks(res.data);
    } catch (err) {
      toast.error("Failed to fetch links");
    }
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete this link?")) {
      try {
        await axiosDelete({ url: `/api/links/${id}` });
        toast.success("Link deleted");
        fetchLinks();
      } catch {
        toast.error("Delete failed");
      }
    }
  };

  const toggleStatus = async (link) => {
    try {
      await axiosPut({
        url: `/api/links/${link._id}`,
        payload: {
          ...link,
          status: link.status === "Read" ? "To Read" : "Read",
        },
      });
      fetchLinks();
    } catch {
      toast.error("Status update failed");
    }
  };

  const filteredLinks =
    filter === "All"
      ? links
      : links.filter((l) => l.status === filter);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">🔗 Useful Links Repository</h3>
        <div className="d-flex gap-2 align-items-center">
          <select
            className="form-select"
            style={{ width: 150 }}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="To Read">To Read</option>
            <option value="Read">Read</option>
          </select>
          <button
            className="btn btn-dark"
            onClick={() => {
              setSelected(null);
              setShowModal(true);
            }}
          >
            + Add Link
          </button>
        </div>
      </div>

      <div className="row">
        {filteredLinks.length > 0 ? (
          filteredLinks.map((link) => (
            <motion.div
              key={link._id}
              className="col-md-6 col-lg-4 mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="card h-100 shadow border-0 rounded-4 p-3">
                <div className="d-flex justify-content-between align-items-start">
                  <h5 className="fw-semibold">{link.title}</h5>
                  <span
                    className={`badge ${
                      link.status === "Read"
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}
                    role="button"
                    onClick={() => toggleStatus(link)}
                  >
                    {link.status}
                  </span>
                </div>
                <p className="text-muted mt-1 small">{link.category}</p>
                <p className="text-body">{link.notes || "No notes."}</p>
                <a
                  href={link.url}
                  className="text-primary text-decoration-none small"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Site ↗
                </a>

                <div className="mt-3 d-flex justify-content-end gap-2">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => {
                      setSelected(link);
                      setShowModal(true);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(link._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-12 text-center">
            <p className="text-muted">No links {filter !== "All" ? `in "${filter}"` : "found"}.</p>
          </div>
        )}
      </div>

      {showModal && (
        <UsefulLinkModal
          link={selected}
          onClose={() => setShowModal(false)}
          onRefresh={fetchLinks}
        />
      )}
    </div>
  );
};

export default UsefulLinksList;
