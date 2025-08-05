import React from "react";

const TestCodeDisplay = ({ code, onCreatePR }) => (
  <div style={{ margin: "2rem" }}>
    <h3>Generated Test Code</h3>
    <pre style={{
      background: "#18181b",
      color: "#f4f4f4",
      padding: "1rem",
      borderRadius: "8px",
      fontSize: "1rem",
      fontFamily: "Fira Mono, Menlo, Monaco, Consolas, monospace",
      marginTop: "1rem",
      boxShadow: "0 2px 12px rgba(0,0,0,0.15)"
    }}>{code}</pre>
    {onCreatePR && (
      <button onClick={onCreatePR} style={{ marginTop: "1rem" }}>
        Create PR with this Test Code
      </button>
    )}
  </div>
);

export default TestCodeDisplay;
