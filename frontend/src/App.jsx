import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Repoes from './pages/Repoes';
import Authenticate from './components/Authenticate';
import RepoContent from './components/RepoContent';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/repoes" element={<Repoes />} />
  <Route path="/repoes/:name" element={<RepoContent />} />
  <Route path="/authenticate" element={<Authenticate />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
