// submit.js
import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    const payload = {
      nodes: nodes.map((n) => ({ id: n.id })),
      edges: edges.map((e) => ({ source: e.source, target: e.target })),
    };

    try {
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const data = await response.json();

      alert(
        `Number of nodes: ${data.num_nodes}\n` +
          `Number of edges: ${data.num_edges}\n` +
          `Is DAG: ${data.is_dag}`,
      );
    } catch (err) {
      alert(`Error contacting backend: ${err.message}`);
    }
  };

  return (
    <div
      style={{ display: "flex", justifyContent: "center", padding: "16px 0" }}
    >
      <button
        onClick={handleSubmit}
        style={{
          padding: "10px 24px",
          background: "#6366f1",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          fontSize: 14,
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Submit
      </button>
    </div>
  );
};
