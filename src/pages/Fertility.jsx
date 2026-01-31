import React from "react";
import { useNavigate } from "react-router-dom";
import "./Fertility.css";

const Fertility = () => {
  const navigate = useNavigate();

  return (
    <div className="fertility-container">
      <h1>Fertility Module</h1>

      <div className="card-container">
        <div
          className="card"
          onClick={() => navigate("/fertility/create")}
        >
          <h3>Create Fertility Form</h3>
          <p>Build fertility form using drag and drop</p>
        </div>

        <div
          className="card"
          onClick={() => navigate("/fertility/fill")}
        >
          <h3>Fill Fertility Form</h3>
          <p>Fill fertility details for patient</p>
        </div>
      </div>
    </div>
  );
};

export default Fertility;
