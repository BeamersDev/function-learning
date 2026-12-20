import { Routes, Route, Navigate } from 'react-router-dom';
import './content/sections';
import Layout from './components/Layout';
import Homepage from './pages/Homepage';
import SectionPage from './pages/SectionPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/:sectionId" element={<SectionPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
