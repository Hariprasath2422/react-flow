import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { fieldStyle } from "./BaseNode";

export const DelayNode = ({ id, data }) => {
  const [seconds, setSeconds] = useState(data?.seconds || 1);

  return (
    <BaseNode
      id={id}
      title="Delay"
      inputs={[{ id: "in" }]}
      outputs={[{ id: "out" }]}
    >
      <label style={{ display: "block" }}>
        Seconds:
        <input
          type="number"
          value={seconds}
          onChange={(e) => setSeconds(e.target.value)}
          style={fieldStyle}
        />
      </label>
    </BaseNode>
  );
};
