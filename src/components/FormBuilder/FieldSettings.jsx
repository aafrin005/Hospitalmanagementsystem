import React from "react";

const FieldSettings = ({ field, onChange }) => {
  if (!field) {
    return (
      <div style={{ width: "250px" }}>
        <h4>Field Settings</h4>
        <p>Select a field</p>
      </div>
    );
  }

  return (
    <div style={{ width: "250px" }}>
      <h4>Field Settings</h4>

      <label>Label</label>
      <input
        type="text"
        value={field.label}
        onChange={(e) =>
          onChange({ ...field, label: e.target.value })
        }
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <label>
        <input
          type="checkbox"
          checked={field.required}
          onChange={(e) =>
            onChange({ ...field, required: e.target.checked })
          }
        />{" "}
        Required
      </label>
    </div>
  );
};

export default FieldSettings;
