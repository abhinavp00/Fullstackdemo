import React, { useState } from "react";
import axios from "axios";
import "./LoginCred.css";

function LoginCred() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const BASE_URL = "http://127.0.0.1:8000/api/paitent/";

  const handleLogin = (e) => {
    e.preventDefault();

    axios.get(BASE_URL)
      .then(res => {
        const patients = res.data;

        const userExists = patients.some(
          p =>
            (p.first_name + " " + p.last_name).toLowerCase() === name.toLowerCase() &&
            p.email.toLowerCase() === email.toLowerCase()
        );

        if (userExists) {
          setMessage("✅ Successfully logged in");
        } else {
          setMessage("❌ Invalid credentials");
        }
      })
      .catch(err => console.error("Error fetching data:", err));
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Login</h2>

      <form className="login-form" onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit" className="login-btn">Login</button>
      </form>

      {message && <h3 className="login-message">{message}</h3>}
    </div>
  );
}

export default LoginCred;
