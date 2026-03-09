// src/pages/EntryDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import '../styles/Dashboard.css';

const EntryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [entry, setEntry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSingleEntry = async () => {
      try {
        const docRef = doc(db, "entries", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setEntry(docSnap.data());
        } else {
          console.log("No such document!");
        }
      } catch (error) {
        console.error("Error getting document:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSingleEntry();
  }, [id]);

  if (loading) return <div className="dashboard-container"><p>Loading...</p></div>;
  if (!entry) return <div className="dashboard-container"><p>Entry not found.</p></div>;

  return (
    <div className="dashboard-container">
      <button 
        onClick={() => navigate(-1)}
        style={{
          background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer',
          marginBottom: '20px', fontSize: '1rem', fontWeight: '600'
        }}
      >
        ← Back to Dashboard
      </button>

      <div className="entry-card" style={{ cursor: 'default', transform: 'none', minHeight: '60vh' }}>
        <div className="card-header" style={{ fontSize: '1.2rem' }}>
          <span>{entry.date}</span>
          <span style={{ fontSize: '1.5rem' }}>{entry.mood}</span>
        </div>
        <p style={{ lineHeight: '1.8', color: '#374151', whiteSpace: 'pre-line', fontSize: '1.1rem' }}>
          {entry.text}
        </p>
      </div>
    </div>
  );
};

export default EntryDetail;