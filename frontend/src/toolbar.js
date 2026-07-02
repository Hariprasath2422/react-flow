// toolbar.js

import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
        padding: "12px 16px",
        background: "#fff",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <DraggableNode type="customInput" label="Input" />
      <DraggableNode type="llm" label="LLM" />
      <DraggableNode type="customOutput" label="Output" />
      <DraggableNode type="text" label="Text" />
      <DraggableNode type="math" label="Math" />
      <DraggableNode type="filter" label="Filter" />
      <DraggableNode type="apiRequest" label="API Request" />
      <DraggableNode type="delay" label="Delay" />
      <DraggableNode type="conditional" label="Conditional" />
    </div>
  );
};
