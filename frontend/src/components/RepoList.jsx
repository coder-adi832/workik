import React from "react";

const RepoList = ({ repos, onSelectRepo }) => (
  <div style={{ margin: "2rem" }}>
    <h3>Your GitHub Repositories</h3>
    <ul>
      {repos.map((repo) => (
        <li key={repo.id}>
          <button onClick={() => onSelectRepo(repo)}>{repo.name}</button>
        </li>
      ))}
    </ul>
  </div>
);

export default RepoList;
