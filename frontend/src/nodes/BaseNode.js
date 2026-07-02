// BaseNode.js
import { Handle, Position } from "reactflow";

const styles = {
  node: {
    minWidth: 220,
    background: "#ffffff",
    borderRadius: 10,
    boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)",
    border: "1px solid #e5e7eb",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontSize: 13,
    overflow: "visible",
  },
  header: {
    padding: "8px 12px",
    fontWeight: 600,
    color: "#fff",
    background: "#6366f1",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  body: {
    padding: 12,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  handle: {
    width: 12,
    height: 12,
    background: "#6366f1",
    border: "2px solid #fff",
    cursor: "crosshair",
  },
};

export const fieldStyle = {
  width: "100%",
  padding: "6px 8px",
  border: "1px solid #d1d5db",
  borderRadius: 6,
  fontSize: 13,
  marginTop: 2,
  boxSizing: "border-box",
};

export const BaseNode = ({
  id,
  title,
  inputs = [],
  outputs = [],
  children,
  width = 220,
}) => {
  return (
    <div style={{ ...styles.node, width }}>
      {inputs.map((handle, i) => (
        <Handle
          key={handle.id || i}
          type="target"
          position={Position.Left}
          id={`${id}-${handle.id}`}
          style={{
            ...styles.handle,
            top:
              handle.top ??
              `${20 + (i / Math.max(inputs.length - 1, 1)) * 60}%`,
          }}
        />
      ))}

      <div style={styles.header}>{title}</div>
      <div style={styles.body}>{children}</div>

      {outputs.map((handle, i) => (
        <Handle
          key={handle.id || i}
          type="source"
          position={Position.Right}
          id={`${id}-${handle.id}`}
          style={{
            ...styles.handle,
            top: handle.top ?? `${((i + 1) / (outputs.length + 1)) * 100}%`,
          }}
        />
      ))}
    </div>
  );
};
