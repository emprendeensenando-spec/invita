
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppContextProvider } from './context/AppContext';
import AdminPage from './pages/AdminPage';
import InvitationPage from './pages/InvitationPage';
import NotFoundPage from './pages/NotFoundPage';
import ProjectEditorPage from './pages/ProjectEditorPage';
import PreviewPage from './pages/PreviewPage';

function App() {
  return (
    <AppContextProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<AdminPage />} />
          <Route path="/editor/:projectId" element={<ProjectEditorPage />} />
          <Route path="/preview/:projectId" element={<PreviewPage />} />
          <Route path="/invitation/:projectId" element={<InvitationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </HashRouter>
    </AppContextProvider>
  );
}

export default App;