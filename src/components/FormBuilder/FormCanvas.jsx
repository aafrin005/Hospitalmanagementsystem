import React from "react";
import { useDroppable } from "@dnd-kit/core";
import SectionHeader from "./SectionHeader";
import DynamicTable from "./DynamicTable";

const FormCanvas = ({ items = [] }) => {
  const { setNodeRef } = useDroppable({
    id: "form-canvas",
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        flex: 1,
        minHeight: "400px",
        background: "#ffffff",
        border: "2px dashed #90caf9",
        padding: "20px",
        borderRadius: "8px",
      }}
    >
      <h4>Form Canvas</h4>

      {items.length === 0 && (
        <p style={{ color: "#999" }}>
          Drag sections from left to build form
        </p>
      )}

      {items.map((item, index) => (
        <div key={index}>
          {item.type === "section" && (
            <>
              <SectionHeader title={item.title} />
              {item.fields.map((f, i) => (
                <div key={i} style={{ marginBottom: "10px" }}>
                  <label>{f.label}</label>
                  <input
                    type="text"
                    style={{ width: "100%", marginTop: "5px" }}
                  />
                </div>
              ))}
            </>
          )}

          {item.type === "table" && (
            <>
              <SectionHeader title={item.title} />
              <DynamicTable title={item.title} columns={item.columns} />
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default FormCanvas;
