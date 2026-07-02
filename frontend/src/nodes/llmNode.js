// llmNode.js
import { BaseNode } from "./BaseNode";

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      inputs={[
        { id: "system", top: "33%" },
        { id: "prompt", top: "66%" },
      ]}
      outputs={[{ id: "response" }]}
    >
      <span>This is an LLM.</span>
    </BaseNode>
  );
};
