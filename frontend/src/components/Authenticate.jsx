import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const Authenticate = () => {
  useEffect(() => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';
    window.location.href = `${backendUrl}/auth/github`;
  }, []);
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #18181b 0%, #23272f 100%)',
      }}
    >
      <Typography
        variant="h5"
        sx={{
          color: '#f1f5f9',
          fontWeight: 500,
          letterSpacing: 1,
          textShadow: '0 2px 16px #0008',
        }}
      >
        Redirecting to GitHub authentication...
      </Typography>
    </Box>
  );
}

export default Authenticate;