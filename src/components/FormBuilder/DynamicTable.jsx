import React, { useState } from "react";

const DynamicTable = ({ title, columns }) => {
  const [rows, setRows] = useState([{}]);

  const addRow = () => {
    setRows([...rows, {}]);
  };

  return (
    <div style={{ marginTop: "15px" }}>
      <h4>{title}</h4>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "10px",
        }}
      >
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th
                key={index}
                style={{
                  border: "1px solid #ccc",
                  padding: "8px",
                  background: "#f5f5f5",
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((_, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((_, colIndex) => (
                <td
                  key={colIndex}
                  style={{ border: "1px solid #ccc", padding: "6px" }}
                >
                  <input
                    type="text"
                    style={{ width: "100%" }}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={addRow}
        style={{
          marginTop: "10px",
          padding: "6px 12px",
          background: "#1e88e5",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        + Add Row
      </button>
    </div>
  );
};

export default DynamicTable;
