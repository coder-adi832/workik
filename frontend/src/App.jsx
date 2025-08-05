import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import GitHubAuth from "./components/GitHubAuth";
import RepoList from "./components/RepoList";
import FileSelector from "./components/FileSelector";
import SummaryList from "./components/SummaryList";
import TestCodeDisplay from "./components/TestCodeDisplay";
import "./App.css";

function App() {
  // UI state
  const [isAuthed, setIsAuthed] = useState(false);
  const [accessToken, setAccessToken] = useState(null);
  const [repos, setRepos] = useState([]);
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [files, setFiles] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [summaries, setSummaries] = useState([]);
  const [selectedSummary, setSelectedSummary] = useState(null);
  const [testCode, setTestCode] = useState("");

  // Placeholder handlers for demo
  // Step 1: Redirect to backend for GitHub OAuth
  const handleAuth = () => {
    window.location.href = "http://localhost:5000/auth/github";
  };

  // Step 2: On callback, extract access_token from URL (if present)
  useEffect(() => {
    const url = new URL(window.location.href);
    const token = url.searchParams.get("access_token");
    if (token) {
      setAccessToken(token);
      setIsAuthed(true);
      // Remove token from URL for cleanliness
      window.history.replaceState({}, document.title, "/");
    }
  }, []);

  // Step 3: Fetch repos if authed and accessToken changes
  useEffect(() => {
    if (isAuthed && accessToken) {
      fetchRepos();
    }
    // eslint-disable-next-line
  }, [isAuthed, accessToken]);

  const fetchRepos = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/repos?access_token=${accessToken}`);
      const data = await res.json();
      setRepos(data);
    } catch (err) {
      setRepos([]);
    }
  };

  const handleSelectRepo = async (repo) => {
    setSelectedRepo(repo);
    // Fetch files from backend
    try {
      const res = await fetch(`http://localhost:5000/api/repos/${repo.name}/files?access_token=${accessToken}`);
      const data = await res.json();
      setFiles(data);
    } catch (err) {
      setFiles([]);
    }
    setSelectedFiles([]);
    setSummaries([]);
    setSelectedSummary(null);
    setTestCode("");
  };

  const handleToggleFile = (filePath) => {
    setSelectedFiles((prev) =>
      prev.includes(filePath)
        ? prev.filter((f) => f !== filePath)
        : [...prev, filePath]
    );
  };

  const handleGenerateSummaries = async () => {
    // Call backend for AI-generated summaries
    try {
      const res = await fetch("http://localhost:5000/api/test-summaries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ files: selectedFiles })
      });
      const data = await res.json();
      setSummaries(data);
    } catch (err) {
      setSummaries([]);
    }
    setSelectedSummary(null);
    setTestCode("");
  };

  const handleSelectSummary = async (summary) => {
    setSelectedSummary(summary);
    // Call backend for AI-generated test code
    try {
      const res = await fetch("http://localhost:5000/api/generate-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ summary })
      });
      const data = await res.json();
      setTestCode(data.code);
    } catch (err) {
      setTestCode("// Error generating test code");
    }
  };

  const handleCreatePR = async () => {
    // Call backend to create PR (placeholder)
    try {
      const res = await fetch("http://localhost:5000/api/create-pr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: testCode, summary: selectedSummary })
      });
      const data = await res.json();
      alert(data.message || "PR created!");
    } catch (err) {
      alert("Error creating PR");
    }
  };

  return (
    <Router>
      <div className="App">
        <h1 className="gradient-text">AI Test Case Generator for GitHub</h1>
        <Routes>
          <Route
            path="/"
            element={
              !isAuthed ? (
                <GitHubAuth onAuth={handleAuth} />
              ) : !selectedRepo ? (
                <RepoList repos={repos} onSelectRepo={handleSelectRepo} />
              ) : files.length > 0 && summaries.length === 0 ? (
                <FileSelector
                  files={files}
                  selectedFiles={selectedFiles}
                  onToggleFile={handleToggleFile}
                  onGenerateSummaries={handleGenerateSummaries}
                />
              ) : summaries.length > 0 && !selectedSummary ? (
                <SummaryList summaries={summaries} onSelectSummary={handleSelectSummary} />
              ) : selectedSummary ? (
                <TestCodeDisplay code={testCode} onCreatePR={handleCreatePR} />
              ) : null
            }
          />
          {/* Optional: Add more SEO-friendly routes for each step */}
          <Route
            path="/repos"
            element={
              isAuthed ? (
                <RepoList repos={repos} onSelectRepo={handleSelectRepo} />
              ) : (
                <Navigate to="/" />
              )
            }
          />
          <Route
            path="/files"
            element={
              isAuthed && selectedRepo && files.length > 0 ? (
                <FileSelector
                  files={files}
                  selectedFiles={selectedFiles}
                  onToggleFile={handleToggleFile}
                  onGenerateSummaries={handleGenerateSummaries}
                />
              ) : (
                <Navigate to="/" />
              )
            }
          />
          <Route
            path="/summaries"
            element={
              isAuthed && selectedRepo && summaries.length > 0 ? (
                <SummaryList summaries={summaries} onSelectSummary={handleSelectSummary} />
              ) : (
                <Navigate to="/" />
              )
            }
          />
          <Route
            path="/testcode"
            element={
              isAuthed && selectedRepo && selectedSummary ? (
                <TestCodeDisplay code={testCode} onCreatePR={handleCreatePR} />
              ) : (
                <Navigate to="/" />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
