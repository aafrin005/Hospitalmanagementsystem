import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { fertilityPalette } from "./fertilityPalette";

const DraggableItem = ({ item }) => {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: JSON.stringify(item),
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{
        padding: "10px",
        marginBottom: "10px",
        background: "#e3f2fd",
        borderRadius: "6px",
        cursor: "grab",
      }}
    >
      {item.type === "section" && `📂 ${item.title}`}
      {item.type === "table" && `📊 ${item.title}`}
    </div>
  );
};

const FieldPalette = () => {
  return (
    <div style={{ width: "260px" }}>
      <h4>Fertility Fields</h4>

      {fertilityPalette.map((item, index) => (
        <DraggableItem key={index} item={item} />
      ))}
    </div>
  );
};

export default FieldPalette;
