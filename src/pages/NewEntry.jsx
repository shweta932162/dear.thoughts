// src/pages/NewEntry.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../firebase'; // <--- Import your firebase connection
import '../styles/Dashboard.css';

const NewEntry = () => {
  const navigate = useNavigate();
  const [entry, setEntry] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = async () => {
    if (!entry.trim()) return; // Don't save empty notes

    // make sure the user is actually signed in before hitting firestore
    if (!auth.currentUser) {
      alert("You must be logged in to save an entry.");
      return;
    }
    console.log("current user at save time:", auth.currentUser?.uid, auth.currentUser?.email);

    setIsSaving(true);

    try {
      // 1. Create a reference to the 'entries' collection
      const entriesRef = collection(db, "entries");

      // 2. Add the document to Firestore
      await addDoc(entriesRef, {
        content: entry,
        userId: auth.currentUser.uid, // Only save for THIS user
        date: new Date().toLocaleDateString(), // Simple date string
        createdAt: serverTimestamp(), // Precise database time
        mood: "😊" // You can make this dynamic later
      });

      console.log("Document written! entry=", entry);
      setMessage("Saved successfully!");
      // give a quick moment to show feedback before routing away
      setTimeout(() => navigate('/'), 500);
    } catch (error) {
      console.error("Error adding document: ", error);
      setMessage(`Save failed: ${error.code || error.message}`);
      // keep the form active so the user can try again
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="hero-card" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
        <h1>✍️ New Thought</h1>
        <p style={{fontSize:'0.9rem', color:'#6b7280'}}>Logged in as: {auth.currentUser?.email || 'no user'}</p>
        
        <textarea
          className="entry-editor"
          placeholder="What's on your mind today?"
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          disabled={isSaving}
          style={{
            width: '100%', height: '300px', padding: '15px',
            borderRadius: '12px', border: '1px solid #e5e7eb',
            fontSize: '1.1rem', fontFamily: 'Nunito, sans-serif',
            marginBottom: '20px', resize: 'vertical'
          }}
        />

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            style={{
              backgroundColor: '#f97316', color: 'white', border: 'none',
              padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold',
              cursor: isSaving ? 'not-allowed' : 'pointer',
              opacity: isSaving ? 0.7 : 1
            }}
          >
            {isSaving ? 'Saving...' : 'Save Entry'}
          </button>
          {message && (
            <span style={{ marginLeft: '10px', alignSelf: 'center', color: isSaving ? '#6b7280' : '#059669' }}>
              {message}
            </span>
          )}
          
          <button 
            onClick={() => navigate('/')}
            style={{
              backgroundColor: 'transparent', color: '#6b7280', border: '1px solid #d1d5db',
              padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer'
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewEntry;