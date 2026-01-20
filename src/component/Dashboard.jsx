import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/signin");
  };

  return (
    <div className="dashboard-bg">
      <div className="dashboard-top">
        <img src={logo} alt="Logo" className="dashboard-logo" />
       
        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

       
            <div>
                <h1>Welcome to Dashboard!</h1>
            </div>
     
    </div>
  );
}
