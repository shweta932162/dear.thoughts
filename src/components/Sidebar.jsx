// src/components/Sidebar.jsx
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { FaBook, FaCalendarAlt, FaPenFancy, FaSignOutAlt } from 'react-icons/fa';
import '../styles/Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleLogout = async () => {
    await auth.signOut(); // Proper Firebase sign out
    localStorage.removeItem('userToken');
    navigate('/login');
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={toggleSidebar}></div>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-top">
          <div className="sidebar-header">
            <h2>Thoughts <span>✨</span></h2>
          </div>

          <nav className="sidebar-nav">
            <NavLink to="/" className="nav-item" onClick={toggleSidebar}>
              <FaBook /> My Entries
            </NavLink>
            <NavLink to="/calendar" className="nav-item" onClick={toggleSidebar}>
              <FaCalendarAlt /> Calendar
            </NavLink>
            <NavLink to="/new" className="nav-item action-btn" onClick={toggleSidebar}>
              <FaPenFancy /> New Entry
            </NavLink>
          </nav>
        </div>

        {/* --- USER PROFILE SECTION --- */}
        <div className="sidebar-footer-profile">
          <div className="user-profile-card">
            <img 
              src={user?.photoURL || 'https://via.placeholder.com/40'} 
              alt="Profile" 
              className="user-avatar"
            />
            <div className="user-details">
              <span className="name">{user?.displayName || 'Rajat Singh'}</span>
              <span className="email">{user?.email || 'Logged in'}</span>
            </div>
          </div>
          <button onClick={handleLogout} className="sidebar-logout-btn" title="Logout">
            <FaSignOutAlt />
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;