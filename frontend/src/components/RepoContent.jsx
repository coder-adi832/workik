
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import FolderIcon from '@mui/icons-material/Folder';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import IconButton from '@mui/material/IconButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import Button from '@mui/material/Button';
import Testbox from './Testbox';

const RepoContent = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [pathStack, setPathStack] = useState([]); // stack of folder paths
  const [contents, setContents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // For Testbox
  const [selectedFile, setSelectedFile] = useState(null); // { name, content }

  const currentPath = pathStack.length > 0 ? pathStack.join('/') : '';

  useEffect(() => {
    const fetchContents = async () => {
      setLoading(true);
      setError(null);
      try {
        const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';
        const url = currentPath
          ? `${backendUrl}/api/repo/${encodeURIComponent(name)}/contents?path=${encodeURIComponent(currentPath)}`
          : `${backendUrl}/api/repo/${encodeURIComponent(name)}/contents`;
        const res = await fetch(url, {
          credentials: 'include',
        });
        if (!res.ok) throw new Error('Failed to fetch repo contents');
        const data = await res.json();
        setContents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchContents();
  }, [name, currentPath]);


  const handleFolderClick = (folderName) => {
    setPathStack((prev) => [...prev, folderName]);
    setSelectedFile(null); // clear file selection when navigating folders
  };

  // Fetch file content and set for Testbox
  const handleFileClick = async (fileItem) => {
    try {
      setSelectedFile({ name: fileItem.name, content: 'Loading...' });
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';
      const url = `${backendUrl}/api/repo/${encodeURIComponent(name)}/file?path=${encodeURIComponent(currentPath ? currentPath + '/' + fileItem.name : fileItem.name)}`;
      const res = await fetch(url, { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to fetch file content');
      const data = await res.json();
      setSelectedFile({ name: fileItem.name, content: data.content });
    } catch (err) {
      setSelectedFile({ name: fileItem.name, content: 'Error loading file content.' });
    }
  };

  const handleBack = () => {
    setPathStack((prev) => prev.slice(0, -1));
  };

  const handleHome = () => {
    navigate('/repoes');
  };

  return (
  <Box sx={{ color: '#f1f5f9', background: 'linear-gradient(135deg, #18181b 0%, #23272f 100%)', minHeight: '100vh', p: 4, overflow: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
        <Button variant="contained" color="primary" onClick={handleHome} sx={{ fontWeight: 600 }}>
          Home
        </Button>
        <Typography variant="h4" sx={{ color: '#60a5fa', fontWeight: 700 }}>{name}</Typography>
      </Box>
  <Box sx={{ display: 'flex', height: '80vh', gap: 3, overflow: 'hidden' }}>
        {/* Left half: Repo contents */}
  <Box sx={{ flex: 1, pr: 2, borderRight: '1px solid #334155', overflowY: 'auto', overflowX: 'hidden' }}>
          {pathStack.length > 0 && (
            <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton onClick={handleBack} sx={{ color: '#60a5fa' }} size="small">
                <ArrowBackIcon />
              </IconButton>
              <Typography variant="body2" sx={{ color: '#cbd5e1' }}>
                /{pathStack.join('/')}
              </Typography>
            </Box>
          )}
          {loading ? (
            <Typography>Loading contents...</Typography>
          ) : error ? (
            <Typography color="error">Error: {error}</Typography>
          ) : contents.length === 0 ? (
            <Typography>No files or folders found in this folder.</Typography>
          ) : (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              {contents.map(item => (
                <Box
                  key={item.sha}
                  sx={{
                    bgcolor: 'rgba(24,24,27,0.95)',
                    borderRadius: 2,
                    boxShadow: 3,
                    p: 2,
                    minWidth: 200,
                    maxWidth: 320,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    border: '1px solid #334155',
                    cursor: item.type === 'dir' ? 'pointer' : item.type === 'file' ? 'pointer' : 'default',
                    '&:hover': item.type === 'dir' ? { borderColor: '#a78bfa', boxShadow: 6 } : item.type === 'file' ? { borderColor: '#60a5fa', boxShadow: 6 } : {},
                  }}
                  onClick={
                    item.type === 'dir'
                      ? () => handleFolderClick(item.name)
                      : item.type === 'file'
                      ? () => handleFileClick(item)
                      : undefined
                  }
                >
                  {item.type === 'dir' ? (
                    <FolderIcon sx={{ color: '#a78bfa', fontSize: 32 }} />
                  ) : (
                    <InsertDriveFileIcon sx={{ color: '#60a5fa', fontSize: 32 }} />
                  )}
                  <Box>
                    <Typography variant="subtitle1" sx={{ color: '#f1f5f9', fontWeight: 600 }}>
                      {item.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#cbd5e1' }}>{item.type === 'dir' ? 'Folder' : 'File'}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          )}
        </Box>
        {/* Right half: TestBox */}
  <Box sx={{ flex: 1, pl: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', overflow: 'hidden' }}>
          <Testbox fileName={selectedFile?.name} fileContent={selectedFile?.content} />
        </Box>
      </Box>
    </Box>
  );
}

export default RepoContent;