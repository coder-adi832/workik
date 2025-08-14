import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import { useNavigate } from 'react-router-dom';

const Repoes = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRepos = async () => {
      setLoading(true);
      setError(null);
      try {
        const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';
        const res = await fetch(`${backendUrl}/api/github/repos`, {
          credentials: 'include',
        });
        if (!res.ok) throw new Error('Failed to fetch repositories');
        const data = await res.json();
        setRepos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRepos();
  }, []);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #18181b 0%, #23272f 100%)',
        color: '#f1f5f9',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        py: 6,
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: 'bold',
          mb: 4,
          letterSpacing: 1,
          textShadow: '0 2px 16px #0008',
          background: 'linear-gradient(90deg, #60a5fa 0%, #a78bfa 50%, #f472b6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          color: 'transparent',
          textTransform: 'uppercase',
        }}
      >
        Your GitHub Repositories
      </Typography>
      {loading ? (
        <Typography variant="body1">Loading repositories...</Typography>
      ) : error ? (
        <Typography color="error">Error: {error}</Typography>
      ) : repos.length === 0 ? (
        <Typography>No repositories found.</Typography>
      ) : (
        <Box sx={{ width: '100%', maxWidth: 800, display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center' }}>
          {repos.map((repo) => (
            <Box
              key={repo.id}
              sx={{
                bgcolor: 'rgba(24,24,27,0.95)',
                borderRadius: 2,
                boxShadow: 4,
                p: 3,
                m: 1,
                minWidth: 260,
                maxWidth: 340,
                flex: '1 1 260px',
                display: 'flex',
                flexDirection: 'column',
                gap: 1.5,
                border: '1px solid #334155',
                transition: 'transform 0.15s',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-4px) scale(1.03)',
                  boxShadow: 8,
                  borderColor: '#60a5fa',
                },
              }}
              onClick={() => navigate(`/repoes/${encodeURIComponent(repo.name)}`)}
            >
              <Typography variant="h6" sx={{ color: '#60a5fa', fontWeight: 700, mb: 1 }}>
                {repo.name}
              </Typography>
              <Typography variant="body2" sx={{ color: '#cbd5e1', mb: 1 }}>
                {repo.description || 'No description'}
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 'auto' }}>
                {repo.language && (
                  <Box sx={{ bgcolor: '#334155', color: '#fff', px: 1.5, py: 0.5, borderRadius: 1, fontSize: 13 }}>
                    {repo.language}
                  </Box>
                )}
                <Box sx={{ color: '#94a3b8', fontSize: 13 }}>
                  ⭐ {repo.stargazers_count}
                </Box>
                <Box sx={{ color: '#94a3b8', fontSize: 13 }}>
                  {repo.private ? 'Private' : 'Public'}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default Repoes;