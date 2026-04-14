// src/components/layout/Sidebar.js
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css"; // custom styles

const Sidebar = () => {
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem("user"));
    // console.log("User:", user);

    return (
        <aside className="sidebar d-flex flex-column p-3 text-white bg-dark shadow" style={{ width: '240px', minHeight: '100vh' }}>
            <h5 className="mt-5 mb-2">📋 Menu</h5>
            <ul className="nav nav-pills flex-column gap-2 mt-4">
                {user?.role === "admin" && (
                    <li className="nav-item">
                        <Link
                            to="/admin/suggestions"
                            className={`nav-link ${location.pathname === "/admin/suggestions" ? "active" : "text-white"}`}
                        >
                            🛠 Admin Panel
                        </Link>
                    </li>
                )}
                <li className="nav-item">
                    <Link
                        to="/dashboard"
                        className={`nav-link ${location.pathname === "/dashboard" ? "active" : "text-white"}`}
                    >
                        📊 Dashboard</Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/appointments"
                        className={`nav-link ${location.pathname === "/appointments" ? "active" : "text-white"}`}
                    >
                        📅 Appointments
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/feedbacks"
                        className={`nav-link ${location.pathname === "/feedbacks" ? "active" : "text-white"}`}
                    >
                        💬 Feedbacks
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/tasks"
                        className={`nav-link ${location.pathname === "/tasks" ? "active" : "text-white"}`}
                    >
                        ✅ Tasks
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/notes"
                        className={`nav-link ${location.pathname === "/notes" ? "active" : "text-white"}`}
                    >
                        🧾 Notes
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/surveys"
                        className={`nav-link ${location.pathname === "/surveys" ? "active" : "text-white"}`}
                    >
                        📝 Surveys
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/goals"
                        className={`nav-link ${location.pathname === "/goals" ? "active" : "text-white"}`}
                    >
                        🎯 Goals
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/attendance"
                        className={`nav-link ${location.pathname === "/attendance" ? "active" : "text-white"}`}
                    >
                        ✅ Attendance
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/resources"
                        className={`nav-link ${location.pathname === "/resources" ? "active" : "text-white"}`}
                    >
                        📚 Resources
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/exams"
                        className={`nav-link ${location.pathname === "/exams" ? "active" : "text-white"}`}
                    >
                        📅 Exams
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/habits"
                        className={`nav-link ${location.pathname === "/habits" ? "active" : "text-white"}`}
                    >
                        🧱 Habit
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/flashcard"
                        className={`nav-link ${location.pathname === "/flashcard" ? "active" : "text-white"}`}
                    >
                        🧠 Quiz Flashcards
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/assignments"
                        className={`nav-link ${location.pathname === "/assignments" ? "active" : "text-white"}`}
                    >
                        📋 Assignments
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/suggestions"
                        className={`nav-link ${location.pathname === "/suggestions" ? "active" : "text-white"}`}
                    >
                        📮 suggestions
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/progress"
                        className={`nav-link ${location.pathname === "/progress" ? "active" : "text-white"}`}
                    >
                        📊 Progress
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/skills"
                        className={`nav-link ${location.pathname === "/skills" ? "active" : "text-white"}`}
                    >
                        📈 Skills
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/journals"
                        className={`nav-link ${location.pathname === "/journals" ? "active" : "text-white"}`}
                    >
                        📝 Journals
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/discussions"
                        className={`nav-link ${location.pathname === "/discussions" ? "active" : "text-white"}`}
                    >
                        🗣️ Discussion
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/syllabus"
                        className={`nav-link ${location.pathname === "/syllabus" ? "active" : "text-white"}`}
                    >
                        📖 Syllabus
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/careers"
                        className={`nav-link ${location.pathname === "/careers" ? "active" : "text-white"}`}
                    >
                        🧭 Careers
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/announce"
                        className={`nav-link ${location.pathname === "/announce" ? "active" : "text-white"}`}
                    >
                        📢 Announcement
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/birthday"
                        className={`nav-link ${location.pathname === "/birthday" ? "active" : "text-white"}`}
                    >
                        🎂 Birthday
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/links"
                        className={`nav-link ${location.pathname === "/links" ? "active" : "text-white"}`}
                    >
                        🔗 Useful Links
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/group-projects"
                        className={`nav-link ${location.pathname === "/group-projects" ? "active" : "text-white"}`}
                    >
                        🤝 Group Projects
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/study-playlist"
                        className={`nav-link ${location.pathname === "/study-playlist" ? "active" : "text-white"}`}
                    >
                        🎥 Study Playlists
                    </Link>
                </li>
                <li className="nav-item">
                    <Link
                        to="/challenges"
                        className={`nav-link ${location.pathname === "/challenges" ? "active" : "text-white"}`}
                    >
                        📅 30-Day Challenge
                    </Link>
                </li>
            </ul>
        </aside>
    );
};

export default Sidebar;
