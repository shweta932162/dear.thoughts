// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, getDocs, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { FaBookOpen, FaTrash, FaPlus } from 'react-icons/fa';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchEntries = async () => {
    try {
      const user = auth.currentUser;
      console.log("fetchEntries current user", user);
      if (!user) return;

      // Ensure this matches the field 'userId' you save in NewEntry
      const q = query(
        collection(db, "entries"),
        where("userId", "==", user.uid),
        orderBy("createdAt", "desc")
      );

      const querySnapshot = await getDocs(q);
      const entriesList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setEntries(entriesList);
    } catch (error) {
      console.error("Error fetching entries:", error);
      setMessage && setMessage(`Failed to load: ${error.code || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // when the auth state changes (e.g. after login) we want to
    // run our query.  `auth.currentUser` may be null on the first
    // render even though the user has a token in localStorage.
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        fetchEntries();
      }
    });
    return unsubscribe;
  }, []);

  const handleDelete = async (e, id) => {
    e.stopPropagation(); // Prevents opening the entry when clicking delete
    if (window.confirm("Are you sure you want to delete this memory?")) {
      try {
        await deleteDoc(doc(db, "entries", id));
        setEntries(entries.filter(entry => entry.id !== id));
      } catch (error) {
        console.error("Error deleting document: ", error);
      }
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dash-header">
        <div className="welcome-text">
          <h1>Welcome, {auth.currentUser?.displayName?.split(' ')[0] || 'Rajat'}</h1>
          <p>You have {entries.length} memories saved.</p>
        </div>
      </header>

      {loading ? (
        <div className="loading-state">Fetching your thoughts...</div>
      ) : (
        <div className="entries-grid">
          {entries.length > 0 ? (
            entries.map((entry) => (
              <div 
                key={entry.id} 
                className="entry-card" 
                onClick={() => navigate(`/entry/${entry.id}`)}
              >
                <div className="card-top">
                  <span className="card-date">{entry.date || 'No Date'}</span>
                  <button 
                    className="delete-icon-btn" 
                    onClick={(e) => handleDelete(e, entry.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
                {/* NOTICE: using entry.content here to match your NewEntry.jsx */}
                <p className="entry-preview">
                  {entry.content ? entry.content.substring(0, 100) : "No content available..."}
                  {entry.content?.length > 100 && "..."}
                </p>
                <span className="read-more-link">Read Full Entry →</span>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <p>Your diary is empty. Start your journey today.</p>
            </div>
          )}

          <div className="add-new-card" onClick={() => navigate('/new')}>
            <FaPlus />
            <p>New Memory</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;