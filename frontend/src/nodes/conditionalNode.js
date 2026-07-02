// conditionalNode.js
import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { fieldStyle } from "./BaseNode";

export const ConditionalNode = ({ id, data }) => {
  const [expression, setExpression] = useState(data?.expression || "");

  return (
    <BaseNode
      id={id}
      title="Conditional"
      inputs={[{ id: "in" }]}
      outputs={[
        { id: "true", top: "33%" },
        { id: "false", top: "66%" },
      ]}
    >
      <label style={{ display: "block" }}>
        If:
        <input
          type="text"
          placeholder="e.g. x > 0"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          style={fieldStyle}
        />
      </label>
    </BaseNode>
  );
};
