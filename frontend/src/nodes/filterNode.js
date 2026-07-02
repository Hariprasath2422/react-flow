// filterNode.js
import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { fieldStyle } from "./BaseNode";

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || "");

  return (
    <BaseNode
      id={id}
      title="Filter"
      inputs={[{ id: "data" }]}
      outputs={[{ id: "filtered" }]}
    >
      <label style={{ display: "block" }}>
        Condition:
        <input
          type="text"
          placeholder="e.g. value > 10"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          style={fieldStyle}
        />
      </label>
    </BaseNode>
  );
};
