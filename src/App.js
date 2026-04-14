// src/App.js
import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from 'react';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';


// [imports remain unchanged]
import DashboardPage from './pages/DashboardPage';
import AppointmentList from './pages/AppointmentPage';
import FeedbackTable from './pages/FeedbackPage';
import TaskTrackerPage from './pages/TaskTrackerPage';
import AuthPage from './pages/AuthPage';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import NotesList from './components/Notes/NotesList';
import SurveysPage from './pages/SurveysPage';
import GoalPage from './pages/GoalPage';
import AttendancePage from './pages/AttendancePage';
import ResourcesPage from './pages/ResourcesPage';
import ExamsPage from './pages/ExamsPage';
import HabitsPage from './pages/HabitsPage';
import FlashcardPage from './pages/FlashcardPage';
import AssignmentPage from './pages/AssignmentPage';
import SuggestionPage from './pages/SuggestionPage';
import AllSuggestions from './components/Admin/AllSuggestions';
import Progresspage from './pages/ProgressPage';
import SkillPage from './pages/SkillPage';
import JournalPage from './pages/JournalPage';
import DiscussionPage from './pages/DiscussionPage';
import SyllabusPage from './pages/SyllabusPage';
import Careerpage from './pages/Careerpage';
import AnnouncePage from './pages/AnnouncePage';
import BirthdayPage from './pages/BirthdayPage';
import LinksPage from './pages/LinksPage';
import GroupProjectPage from './pages/GroupProjectPage';
import StudyPlaylist from './pages/StudyPlaylist';
import ChallengesPage from './pages/ChallengesPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>

      <Router>
        <div className="d-flex">
          {isLoggedIn && <Sidebar />}
          <div className="main-content-wrapper">
            {isLoggedIn && <Header onLogout={handleLogout} />}
            <div className="page-container">
              <Routes>
                {/* All routes unchanged */}
                <Route
                  path="/dashboard"
                  element={isLoggedIn ? <DashboardPage /> : <Navigate to="/dashboard" replace />} />
                <Route
                  path="/" element={isLoggedIn ? <Navigate to="/appointments" replace /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/auth" element={isLoggedIn ? <Navigate to="/appointments" replace /> : <AuthPage onLogin={() => setIsLoggedIn(true)} />} />
                <Route
                  path="/appointments"
                  element={isLoggedIn ? <AppointmentList /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/feedbacks"
                  element={isLoggedIn ? <FeedbackTable /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/tasks"
                  element={isLoggedIn ? <TaskTrackerPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/notes"
                  element={isLoggedIn ? <NotesList /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/surveys"
                  element={isLoggedIn ? <SurveysPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/goals"
                  element={isLoggedIn ? <GoalPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/attendance"
                  element={isLoggedIn ? <AttendancePage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/resources"
                  element={isLoggedIn ? <ResourcesPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/exams"
                  element={isLoggedIn ? <ExamsPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/habits"
                  element={isLoggedIn ? <HabitsPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/flashcard"
                  element={isLoggedIn ? <FlashcardPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/assignments"
                  element={isLoggedIn ? <AssignmentPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/suggestions"
                  element={isLoggedIn ? <SuggestionPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/admin/suggestions"
                  element={user?.role === "admin" ? <AllSuggestions /> : <Navigate to="/auth" />} />
                <Route
                  path="/progress"
                  element={isLoggedIn ? <Progresspage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/skills"
                  element={isLoggedIn ? <SkillPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/journals"
                  element={isLoggedIn ? <JournalPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/discussions"
                  element={isLoggedIn ? <DiscussionPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/syllabus"
                  element={isLoggedIn ? <SyllabusPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/careers"
                  element={isLoggedIn ? <Careerpage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/announce"
                  element={isLoggedIn ? <AnnouncePage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/birthday"
                  element={isLoggedIn ? <BirthdayPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/links"
                  element={isLoggedIn ? <LinksPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="/group-projects"
                  element={isLoggedIn ? <GroupProjectPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="study-playlist"
                  element={isLoggedIn ? <StudyPlaylist /> : <Navigate to="/auth" replace />} />
                <Route
                  path="challenges"
                  element={isLoggedIn ? <ChallengesPage /> : <Navigate to="/auth" replace />} />
                <Route
                  path="*"
                  element={isLoggedIn ? <h4 className="text-center text-muted mt-5">🔍 Page not found</h4> : <Navigate to="/auth" replace />} />
              </Routes>
            </div>
          </div>
        </div>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          theme="colored"
        />
      </Router>

    </>

  );
}

export default App;
