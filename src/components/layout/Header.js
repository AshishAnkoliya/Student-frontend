// src/components/layout/Header.js
// import React from "react";

// const Header = ({ onLogout }) => {
//   return (
//     <header className="d-flex justify-content-between align-items-center px-4 py-3 border-bottom bg-white shadow-sm sticky-top">
//       <h4 className="m-0 fw-bold text-primary">🎓 Student Dashboard</h4>
//       <button className="btn btn-outline-danger" onClick={onLogout}>
//         Logout
//       </button>
//     </header>
//   );
// };

// export default Header;

// src/components/layout/Header.js
import React from "react";
import { Dropdown } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";

const Header = ({ onLogout }) => {
  return (
    <header className="d-flex justify-content-between align-items-center px-4 py-3 border-bottom bg-white shadow-sm sticky-top">
      {/* Logo / Title */}
      <h4 className="m-0 fw-bold text-primary d-flex align-items-center gap-2">
        🎓 Student Dashboard
      </h4>

      {/* Right section: user dropdown */}
      <Dropdown align="end">
        <Dropdown.Toggle
          variant="light"
          className="d-flex align-items-center gap-2 border rounded-pill px-3 py-1"
          id="dropdown-user"
        >
          <FaUserCircle size={24} className="text-secondary" />
          <span className="fw-semibold d-none d-md-inline">Student</span>
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item disabled>👤 Profile (coming soon)</Dropdown.Item>
          <Dropdown.Item disabled>⚙️ Settings</Dropdown.Item>
          <Dropdown.Divider />
          <Dropdown.Item onClick={onLogout} className="text-danger">
            🚪 Logout
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </header>
  );
};

export default Header;  

