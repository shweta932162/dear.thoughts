// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute'; // <--- IMPORT
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
// import Landing from './pages/Landing';
import NewEntry from './pages/NewEntry';
import Calendar from './pages/Calendar';
import EntryDetail from './pages/EntryDetail';
import { FaBars } from 'react-icons/fa';
import './styles/App.css';

// The Layout for pages that HAVE a sidebar
const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="app-container">
      <button className="mobile-menu-btn" onClick={toggleSidebar}>
        <FaBars size={20} />
      </button>
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* --- PUBLIC ROUTES (No Login Required) --- */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* --- PROTECTED ROUTES (Login Required) --- */}
        <Route path="/*" element={
          <ProtectedRoute>  {/* <--- THE GUARD */}
            <MainLayout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/new" element={<NewEntry />} />
                <Route path="/entry/:id" element={<EntryDetail />} />
                <Route path="/calendar" element={<Calendar />} />
              </Routes>
            </MainLayout>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;