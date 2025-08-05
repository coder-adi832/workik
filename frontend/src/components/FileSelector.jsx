import React from "react";

const FileSelector = ({ files, selectedFiles, onToggleFile, onGenerateSummaries }) => (
  <div style={{ margin: "2rem" }}>
    <h3>Select Files</h3>
    <ul>
      {files.map((file) => (
        <li key={file.path}>
          <label>
            <input
              type="checkbox"
              checked={selectedFiles.includes(file.path)}
              onChange={() => onToggleFile(file.path)}
            />
            {file.path}
          </label>
        </li>
      ))}
    </ul>
    <button onClick={onGenerateSummaries} disabled={selectedFiles.length === 0}>
      Generate Test Case Summaries
    </button>
  </div>
);

export default FileSelector;
