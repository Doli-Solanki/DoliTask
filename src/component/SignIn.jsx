import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import vector from "../assets/vector.png";

export default function SignIn() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignIn = (e) => {
    e.preventDefault();

    if (formData.email && formData.password) {
      alert("Signed In Successfully");
      navigate("/");
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-container">
        <div className="auth-left">
          <img src={vector} alt="SignIn" className="auth-image" />
        </div>
        <div className="auth-card">
        <h1 className="auth-title">SIGN IN</h1>
        <p className="auth-subtitle">Enter your email and password to login</p>

        <form onSubmit={handleSignIn} className="auth-form">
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
            SIGN IN
          </button>

          <div className="divider">OR</div>

          <div className="social-links">
            <a href="#" className="social-icon">I</a>
            <a href="#" className="social-icon">F</a>
            <a href="#" className="social-icon">T</a>
            <a href="#" className="social-icon">G</a>
          </div>
        </form>

        <p className="bottom-text">
          Don't have an account? <Link to="/signup">SIGN UP</Link>
        </p>
        </div>
      </div>
    </div>
  );
}
