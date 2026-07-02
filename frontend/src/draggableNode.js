// draggableNode.js

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData),
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      style={{
        padding: "8px 14px",
        borderRadius: 8,
        border: "1px solid #6366f1",
        color: "#6366f1",
        background: "#fff",
        fontSize: 13,
        fontWeight: 500,
        cursor: "grab",
        userSelect: "none",
      }}
      draggable
    >
      <span>{label}</span>
    </div>
  );
};
