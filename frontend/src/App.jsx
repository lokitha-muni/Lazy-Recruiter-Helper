import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BatchAnalysisPage from './pages/BatchAnalysisPage';
import DashboardPage from './pages/DashboardPage';
import ResultPage from './pages/ResultPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/batch" element={<BatchAnalysisPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/result/:id" element={<ResultPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
