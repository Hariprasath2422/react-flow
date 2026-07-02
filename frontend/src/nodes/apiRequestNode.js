// apiRequestNode.js
import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { fieldStyle } from "./BaseNode";

export const APIRequestNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || "");
  const [method, setMethod] = useState(data?.method || "GET");

  return (
    <BaseNode
      id={id}
      title="API Request"
      inputs={[{ id: "payload" }]}
      outputs={[{ id: "response" }]}
    >
      <label style={{ display: "block", marginBottom: 6 }}>
        URL:
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={fieldStyle}
        />
      </label>
      <label style={{ display: "block" }}>
        Method:
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          style={fieldStyle}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
        </select>
      </label>
    </BaseNode>
  );
};
