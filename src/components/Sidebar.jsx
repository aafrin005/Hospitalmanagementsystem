import React from "react";
import { useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <h2 className="logo">Hospital HMS</h2>

      <ul>
        <li onClick={() => navigate("/")}>Dashboard</li>
        <li>Patient Details</li>
        <li>Patient Reports</li>
        <li>Patient Billing</li>
        <li>Appointment</li>
        <li>User List</li>
        <li>Drug Inventory</li>
        <li>In Patient</li>
        <li onClick={() => navigate("/fertility")}>
          Fertility
        </li>
        <li>Reports & Charts</li>
      </ul>
    </div>
  );
};

export default Sidebar;
