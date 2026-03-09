import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { auth } from '../firebase';

const ProtectedRoute = ({ children }) => {
  // We'll listen for Firebase auth state instead of relying solely on
  // a localStorage flag.  This ensures `auth.currentUser` is populated
  // when the user lands on a protected page (so writes/queries work).
  const [authChecked, setAuthChecked] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
      setAuthChecked(true);
    });
    return unsubscribe;
  }, []);

  // while we're waiting for Firebase to tell us who the user is,
  // render nothing (or a loading indicator if you'd like)
  if (!authChecked) return null; // could also return <div>Loading...</div>

  if (!user) {
    // if there's no authenticated user, send them to login
    return <Navigate to="/login" replace />;
  }

  // user is logged in, render the protected content
  return children;
};

export default ProtectedRoute;