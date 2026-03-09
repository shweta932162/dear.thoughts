import { useState, useEffect } from "react";
import "../styles/App.css";
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../firebase';

function Diary() {
  const [date, setDate] = useState("");
  const [entry, setEntry] = useState("");
  const [message, setMessage] = useState("");

  const saveEntry = async () => {
    if (!date || !entry) {
      alert("Please select a date and write something.");
      return;
    }
    try {
      if (auth.currentUser) {
        await addDoc(collection(db, "entries"), {
          content: entry,
          userId: auth.currentUser.uid,
          date,
          createdAt: serverTimestamp(),
        });
        console.log(`saved diary entry for ${date} to Firestore`);
      } else {
        localStorage.setItem(date, entry);
        console.log(`saved diary entry for ${date} to localStorage`);
      }
      alert("Entry saved successfully!");
      setMessage("Saved successfully.");
      // don't clear, let effect update if date changes
      // setEntry("");
      // setDate("");
    } catch (err) {
      console.error("save failed", err);
      alert("Could not save entry – see console for details.");
      setMessage("Save failed. See console.");
    }
  };

  const viewEntry = () => {
    const saved = localStorage.getItem(date);
    setEntry(saved || "");
  };

  // automatically pull whatever is stored when the date changes
  useEffect(() => {
    if (!date) return;
    const saved = localStorage.getItem(date);
    setEntry(saved || "");
  }, [date]);

  const logout = () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "/";
  };

  return (
  <div className="workspace">
    <div className="editor-section">
      <h1>Today’s Thoughts</h1>
<p className="editor-subtitle">
  Write freely. This space is only yours.
</p>

      <input
        className="editor-date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <textarea
        className="editor-text"
        placeholder="Start writing… let your thoughts flow."
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
      />

      <div className="editor-actions">
        <button className="fab save" onClick={saveEntry}>💾</button>
        <button className="fab view" onClick={viewEntry}>📖</button>
        <button className="fab logout" onClick={logout}>🚪</button>
      </div>
      {message && <p className="message">{message}</p>}
    </div>
  </div>
);
}
export default Diary;
