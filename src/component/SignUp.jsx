import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SignUp() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignUp = (e) => {
    e.preventDefault();

    if (formData.name && formData.email && formData.password) {
      alert("Account Created Successfully ");
      navigate("/signin");
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h1 className="auth-title">SIGN UP</h1>
        <p className="auth-subtitle">Enter your email and password to register</p>

        <form onSubmit={handleSignUp} className="auth-form">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />

          <div className="checkbox-row">
            <input type="checkbox" id="newsletter" />
            <label htmlFor="newsletter">Subscribe to weekly newsletter</label>
          </div>

          <button className="btn-primary" type="submit">
            SIGN UP
          </button>
        </form>

        <p className="bottom-text">
          Already have an account? <Link to="/signin">SIGN IN</Link>
        </p>
      </div>
    </div>
  );
}
