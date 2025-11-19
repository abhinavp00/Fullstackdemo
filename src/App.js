import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./App.css"; 

function App() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    gender: "",
    dob: "",
    phone_number: "",
    email: "",
  });

  const BASE_URL = "http://127.0.0.1:8000/api/paitent/";
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post(BASE_URL, formData)
      .then(() => {
        alert("Patient added successfully!");

        setFormData({
          first_name: "",
          last_name: "",
          gender: "",
          dob: "",
          phone_number: "",
          email: "",
        });

        navigate("/login");
      })
      .catch((err) => console.error("Error submitting data:", err));
  };

  return (
    <div className="app-container">
      <h1 className="title">Patient Registration</h1>

      <form className="form-box" onSubmit={handleSubmit}>
        <input type="text" name="first_name" placeholder="First name"
          value={formData.first_name} onChange={handleChange} required />

        <input type="text" name="last_name" placeholder="Last name"
          value={formData.last_name} onChange={handleChange} required />

        <input type="text" name="gender" placeholder="Gender"
          value={formData.gender} onChange={handleChange} required />

        <input type="date" name="dob" value={formData.dob}
          onChange={handleChange} required />

        <input type="number" name="phone_number"
          placeholder="Phone number" value={formData.phone_number}
          onChange={handleChange} required />

        <input type="email" name="email" placeholder="Email"
          value={formData.email} onChange={handleChange} required />

        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
}

export default App;
