import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import 'react-calendar/dist/Calendar.css';
import '../styles/Calendar.css';

const CalendarView = () => {
  const [entries, setEntries] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAllEntries = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const q = query(collection(db, "entries"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // Convert Firestore timestamp or string to JS Date object
        dateObj: doc.data().createdAt?.toDate ? doc.data().createdAt.toDate() : new Date(doc.data().date)
      }));
      setEntries(data);
    };
    fetchAllEntries();
  }, []);

  // Function to highlight dates that have entries
  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      const hasEntry = entries.some(entry => 
        entry.dateObj.toDateString() === date.toDateString()
      );
      return hasEntry ? 'highlight-date' : null;
    }
  };

  const handleDateClick = (date) => {
    const entryOnDate = entries.find(e => e.dateObj.toDateString() === date.toDateString());
    if (entryOnDate) {
      navigate(`/entry/${entryOnDate.id}`);
    } else {
      if (window.confirm("No entry for this date. Want to write one?")) {
        navigate('/new');
      }
    }
  };

  return (
    <div className="dashboard-container">
      <div className="calendar-card">
        <h1>Your Memory Map 🗓️</h1>
        <p>Click on a highlighted date to revisit that moment.</p>
        
        <div className="calendar-wrapper">
          <Calendar 
            onChange={setSelectedDate} 
            value={selectedDate} 
            tileClassName={tileClassName}
            onClickDay={handleDateClick}
          />
        </div>
      </div>
    </div>
  );
};

export default CalendarView;