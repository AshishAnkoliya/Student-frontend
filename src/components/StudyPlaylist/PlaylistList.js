import React, { useEffect, useState, useCallback } from "react";
import { axiosDelete, axiosGet } from "../../utils/axios";
import { toast } from "react-toastify";
import PlaylistModal from "./PlaylistModal";
import { motion } from "framer-motion";
import VideoPreviewModal from "./VideoPreviewModal";

const PlaylistList = () => {
    const [videos, setVideos] = useState([]);
    const [selected, setSelected] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const [previewUrl, setPreviewUrl] = useState(null);

    // Fetch all playlist videos from backend
    const fetchVideos = useCallback(async () => {
        try {
            const res = await axiosGet({ url: "/api/study-playlist" });
            setVideos(res.data);
        } catch (err) {
            toast.error("Failed to load videos");
        }
    }, []);

    // Delete a specific video
    const handleDelete = async (id) => {
        if (window.confirm("Delete this video?")) {
            try {
                await axiosDelete({ url: `/api/study-playlist/${id}` });
                toast.success("Deleted");
                fetchVideos();
            } catch (err) {
                toast.error("Delete failed");
            }
        }
    };

    useEffect(() => {
        fetchVideos();
    }, [fetchVideos]);

    // 🧠 Helper to identify recently added video (within 10 seconds)
    const isRecentlyAdded = (video) => {
        const addedTime = new Date(video.addedAt || video.createdAt).getTime();
        const now = Date.now();
        return now - addedTime < 10000; // 10 seconds
    };

    const convertToEmbedUrl = (url) => {
        try {
            const parsed = new URL(url);

            // YouTube
            if (parsed.hostname.includes("youtube.com") && parsed.pathname === "/watch") {
                const videoId = parsed.searchParams.get("v");
                return `https://www.youtube.com/embed/${videoId}`;
            }

            // youtu.be short links
            if (parsed.hostname === "youtu.be") {
                return `https://www.youtube.com/embed${parsed.pathname}`;
            }

            // Vimeo
            if (parsed.hostname.includes("vimeo.com")) {
                const vimeoId = parsed.pathname.split("/").pop();
                return `https://player.vimeo.com/video/${vimeoId}`;
            }

            return url; // fallback
        } catch (err) {
            return url;
        }
    };

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold">🎥 Study Playlist</h4>
                <button
                    className="btn btn-dark"
                    onClick={() => {
                        setSelected(null);
                        setShowModal(true);
                    }}
                >
                    + Add Video
                </button>
            </div>

            {/* Cards section - flex container with max 3 per row */}
            <div
                className="d-flex flex-wrap justify-content-start gap-4"
                style={{ rowGap: "2rem" }}
            >
                {/* .map runs once per video, and returns a motion.div */}
                {videos.map((video, index) => {
                    const isNew = isRecentlyAdded(video); // 💡 Only inside .map block

                    return (
                        <motion.div
                            key={video._id}
                            layout
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: isNew ? [1, 1.05, 1] : [1, 1.015, 1],
                                background: [
                                    "linear-gradient(135deg, #fdfbfb, #ebedee)",
                                    "linear-gradient(135deg, #e0f7fa, #f1f8e9)",
                                    "linear-gradient(135deg, #fdfbfb, #ebedee)",
                                ],
                                boxShadow: isNew
                                    ? [
                                        "0 0 10px rgba(0,0,0,0.2)",
                                        "0 0 20px rgba(0,0,0,0.4)",
                                        "0 0 10px rgba(0,0,0,0.2)",
                                    ]
                                    : "0 2px 6px rgba(0, 0, 0, 0.1)",
                                transition: {
                                    duration: 0.6,
                                    delay: index * 0.1,
                                    ease: "easeOut",
                                    scale: {
                                        repeat: isNew ? 0 : Infinity,
                                        duration: 2,
                                        ease: "easeInOut",
                                    },
                                    background: {
                                        repeat: Infinity,
                                        duration: 8,
                                        ease: "easeInOut",
                                    },
                                },
                            }}
                            exit={{ opacity: 0, y: 20, scale: 0.9 }}
                            className="card shadow-sm p-3"
                            style={{
                                flex: "1 1 calc(33.333% - 1rem)",
                                minWidth: "280px",
                                maxWidth: "100%",
                                borderRadius: "1rem",
                                backgroundSize: "300% 300%",
                                backgroundPosition: "center",
                            }}
                        >
                            <h5 className="fw-semibold mb-1">{video.title}</h5>
                            <p className="text-muted small mb-1">{video.subject}</p>
                            <p className="mb-2" style={{ fontSize: "0.9rem" }}>
                                {video.description}
                            </p>
                            <div className="d-flex flex-wrap gap-2 mb-2">
                                {video.tags?.map((tag, i) => (
                                    <span key={i} className="badge bg-secondary">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div className="d-flex gap-2 mt-auto">
                                {/* <a
                                    href={video.videoLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-sm btn-outline-primary"
                                >
                                    ▶️ Watch
                                </a> */}
                                <button
                                    className="btn btn-sm btn-outline-primary"
                                    onClick={() => setPreviewUrl(convertToEmbedUrl(video.videoLink))}
                                >
                                    🎥 Preview
                                </button>
                                <button
                                    className="btn btn-sm btn-outline-success"
                                    onClick={() => {
                                        setSelected(video);
                                        setShowModal(true);
                                    }}
                                >
                                    ✏️ Edit
                                </button>
                                <button
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() => handleDelete(video._id)}
                                >
                                    🗑️ Delete
                                </button>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Modal for add/edit */}
            {showModal && (
                <PlaylistModal
                    video={selected}
                    onClose={() => setShowModal(false)}
                    onRefresh={fetchVideos}
                />
            )}
            {previewUrl && (
                <VideoPreviewModal
                    videoUrl={previewUrl}
                    onClose={() => setPreviewUrl(null)}
                />
            )}
        </div>
    );
};

export default PlaylistList;
