import React, { useState } from "react";
import { DndContext } from "@dnd-kit/core";
import FieldPalette from "./FieldPalette";
import FormCanvas from "./FormCanvas";

const FormBuilder = () => {
  const [canvasItems, setCanvasItems] = useState([]);

  const handleDragEnd = (event) => {
    const { over, active } = event;

    if (over && over.id === "form-canvas") {
      setCanvasItems((prev) => [
        ...prev,
        JSON.parse(active.id),
      ]);
    }
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div style={{ display: "flex", gap: "20px" }}>
        <FieldPalette />
        <FormCanvas items={canvasItems} />
      </div>
    </DndContext>
  );
};

export default FormBuilder;
