// textNode.js
import { useState, useRef, useEffect } from "react";
import { useUpdateNodeInternals } from "reactflow";
import { BaseNode, fieldStyle } from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);
  const updateNodeInternals = useUpdateNodeInternals();

  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.width = "auto";
      el.style.height = `${el.scrollHeight}px`;
      el.style.width = `${Math.min(Math.max(el.scrollWidth, 180), 400)}px`;
    }
  }, [currText]);

  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...currText.matchAll(regex)];
    const uniqueVars = [...new Set(matches.map((m) => m[1]))];
    setVariables(uniqueVars);
  }, [currText]);

  // Tell ReactFlow to recalculate this node's handle positions
  // whenever the number/set of variables changes
  useEffect(() => {
    updateNodeInternals(id);
  }, [variables, id, updateNodeInternals]);

  const handleTextChange = (e) => setCurrText(e.target.value);

  return (
    <BaseNode
      id={id}
      title="Text"
      inputs={variables.map((v) => ({ id: v }))}
      outputs={[{ id: "output" }]}
    >
      <label style={{ display: "block" }}>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          rows={1}
          style={{
            ...fieldStyle,
            resize: "none",
            overflow: "hidden",
            fontFamily: "inherit",
          }}
        />
      </label>
    </BaseNode>
  );
};
