import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import AdminDashboard from '../admin/AdminDashboard';
import TeamManagerDashboard from '../team-manager/TeamManagerDashboard';
import PlayerDashboard from '../player/PlayerDashboard';
import FanDashboard from '../fan/FanDashboard';

const DashboardPage = () => {
  const { user } = useAuth();

  const renderDashboard = () => {
    switch (user?.role) {
      case 'ADMIN':
        return <AdminDashboard />;
      case 'TEAM_MANAGER':
        return <TeamManagerDashboard />;
      case 'PLAYER':
        return <PlayerDashboard />;
      case 'FAN':
        return <FanDashboard />;
      default:
        return <FanDashboard />;
    }
  };

  return renderDashboard();
};

export default DashboardPage;