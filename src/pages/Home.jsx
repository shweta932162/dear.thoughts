import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import DiaryForm from "../components/DiaryForm";
import DiaryViewer from "../components/DiaryViewer";
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../firebase';

function Home() {
  const [date, setDate] = useState("");
  const [entry, setEntry] = useState("");
  const [message, setMessage] = useState("");

  const saveEntry = async () => {
    if (!date || !entry) {
      setMessage("Please select a date and write something.");
      return;
    }

    try {
      if (auth.currentUser) {
        // logged-in path: push to Firestore
        await addDoc(collection(db, "entries"), {
          content: entry,
          userId: auth.currentUser.uid,
          date,
          createdAt: serverTimestamp(),
        });
        console.log(`saved entry for ${date} to Firestore`);
      } else {
        // fallback for unauthenticated demo users
        localStorage.setItem(date, entry);
        console.log(`saved entry for ${date} to localStorage`);
      }
      setMessage("Diary entry saved successfully!");
      // do NOT clear the form so people can see what they saved
      // setEntry("");
      // setDate("");
    } catch (err) {
      console.error("could not write entry", err);
      setMessage("Failed to save entry – check console.");
    }
  };

  const loadEntry = () => {
    const saved = localStorage.getItem(date);
    if (saved) {
      setEntry(saved);
      setMessage("Entry loaded.");
    } else {
      setEntry("");
      setMessage("No entry found for this date.");
    }