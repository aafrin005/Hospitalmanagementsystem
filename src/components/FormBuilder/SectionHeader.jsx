import React from "react";

const SectionHeader = ({ title }) => {
  return (
    <div
      style={{
        marginTop: "25px",
        marginBottom: "10px",
        padding: "10px",
        background: "#e3f2fd",
        borderRadius: "6px",
        fontWeight: "bold",
        fontSize: "16px",
        color: "#0d47a1",
      }}
    >
      {title}
    </div>
  );
};

export default SectionHeader;

