import React from "react";

const SummaryList = ({ summaries, onSelectSummary }) => (
  <div style={{ margin: "2rem" }}>
    <h3>Test Case Summaries</h3>
    <ul>
      {summaries.map((summary, idx) => (
        <li key={idx}>
          <button onClick={() => onSelectSummary(summary)}>{summary.title}</button>
          <p>{summary.description}</p>
        </li>
      ))}
    </ul>
  </div>
);

export default SummaryList;
