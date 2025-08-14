
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';

const Home = () => {

  const navigate = useNavigate();
  const handleGithubAuth = () => {
    navigate('/authenticate');
  };


  return (
    <>
      <style>
        {`
          @keyframes gradient-cycle {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }
        `}
      </style>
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
          variant="h2"
          sx={{
            fontWeight: 'bold',
            mb: 4,
            letterSpacing: 1,
            textShadow: '0 2px 16px #0008',
            background: 'linear-gradient(270deg, #ff0000, #ff9900, #ffee00, #33ff00, #00ffee, #0066ff, #cc00ff, #ff0080, #ff0000)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent',
            textTransform: 'uppercase',
            backgroundSize: '200% 200%',
            animation: 'gradient-cycle 6s linear infinite',
          }}
        >
          AI test case generator
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={handleGithubAuth}
          sx={{
            background: 'linear-gradient(90deg, #24292f 60%, #1f2937 100%)',
            color: '#fff',
            fontWeight: 600,
            letterSpacing: 0.5,
            px: 4,
            py: 1.5,
            borderRadius: 2,
            boxShadow: '0 2px 12px rgba(0,0,0,0.18)',
            '&:hover': {
              background: '#57606a',
            },
          }}
        >
          Authenticate with GitHub
        </Button>
      </Box>
    </>
  );
}

export default Home;