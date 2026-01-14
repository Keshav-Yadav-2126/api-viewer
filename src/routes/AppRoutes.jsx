import { Routes, Route, Navigate } from 'react-router-dom';
import TabPage from '../pages/TabPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/posts" />} />
      <Route path="/:tabId" element={<TabPage />} />
    </Routes>
  );
};

export default AppRoutes;
