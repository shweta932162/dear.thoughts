import { useNavigate } from "react-router-dom";
import "../styles/Landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">📝 Thoughts.</h2>
        <button className="nav-btn" onClick={() => navigate("/")}>
          Login / Sign Up
        </button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1>
          Your private space to write, <br />
          reflect, and grow.
        </h1>

        <p>
          No likes. No algorithms. No distractions. <br />
          Just your thoughts, safely stored for you.
        </p>

        <div className="hero-buttons">
          <button onClick={() => navigate("/signup")}>
            Start Your Journey
          </button>
          <button className="secondary" onClick={() => navigate("/")}>
            Log In
          </button>
        </div>
      </section>

      {/* INFO CARDS */}
      <section className="cards">
        <div className="card">
          <h3>🔒 Private by Design</h3>
          <p>
            Your diary belongs to you. Stored securely and never shared
            without your permission.
          </p>
        </div>

        <div className="card">
          <h3>🧠 Mindful Writing</h3>
          <p>
            Write freely without the pressure of comments, likes, or
            comparisons.
          </p>
        </div>

        <div className="card">
          <h3>📅 Organised Thoughts</h3>
          <p>
            Access your thoughts anytime with date-wise diary entries.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Landing;