// src/pages/Login.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth'; 
import { auth, googleProvider } from '../firebase';
import { FaGoogle, FaArrowRight } from 'react-icons/fa';
import '../styles/Auth.css';

const Login = () => {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      localStorage.setItem('userToken', result.user.accessToken);
      navigate('/');
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  };

  return (
    <div className="login-page">
      {/* Left Side: Visual/Marketing */}
      <div className="login-visual">
        <div className="visual-content">
          <h1>Capture every <br/><span>fleeting thought.</span></h1>
          <p>Join thousands of users who trust Dear Thoughts for their daily reflection.</p>
          <div className="visual-quote">
            <p>"The unexamined life is not worth living."</p>
            <span>— Socrates</span>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="login-container">
        <div className="login-box">
          <div className="login-header">
            <div className="brand">
              <span className="logo-emoji">🐵</span>
              <span className="logo-text">Dear Thoughts</span>
            </div>
            <h2>Welcome back</h2>
            <p>Please enter your details to sign in.</p>
          </div>

          <button className="google-btn" onClick={handleGoogleLogin}>
            <FaGoogle className="g-icon" />
            Continue with Google
          </button>

          <div className="divider">
            <span>OR</span>
          </div>

          <form className="login-form" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <label>Email address</label>
              <input type="email" placeholder="Enter your email" disabled />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input type="password" placeholder="••••••••" disabled />
            </div>
            <div className="form-options">
              <label className="remember">
                <input type="checkbox" /> Remember for 30 days
              </label>
              <a href="#forgot" className="forgot-link">Forgot password?</a>
            </div>
            <button type="submit" className="submit-btn" disabled>
              Sign in <FaArrowRight />
            </button>
          </form>

          <p className="signup-prompt">
            Don't have an account? <a href="/signup">Sign up for free</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;