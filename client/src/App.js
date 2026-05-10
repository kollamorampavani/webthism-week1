import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/")
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setMessage("Failed to load message from server.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="app-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      <main className="main-card">
        <header className="card-header">
          <h1 className="title">Week 1</h1>
          <h2 className="subtitle">Full Stack Project</h2>
        </header>
        <div className="content-section">
          {loading ? (
            <div className="loader"></div>
          ) : (
            <p className="message-text">{message}</p>
          )}
        </div>
        <footer className="card-footer">
          <button className="action-button">Explore Features</button>
        </footer>
      </main>
    </div>
  );
}

export default App;