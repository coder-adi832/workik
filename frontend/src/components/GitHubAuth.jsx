import React from "react";

const GitHubAuth = ({ onAuth }) => {
  // Placeholder for GitHub OAuth
  return (
    <div style={{ margin: "2rem" }}>
      <h2>Connect to GitHub</h2>
      <button onClick={onAuth}>Authenticate with GitHub</button>
    </div>
  );
};

export default GitHubAuth;
