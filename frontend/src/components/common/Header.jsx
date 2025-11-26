import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Chip,
} from '@mui/material';
import {
  AccountCircle,
  Sports,
  Logout,
  Dashboard,
  Settings,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/leagues');
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const getDashboardPath = () => {
    const roleDashboards = {
      ADMIN: '/admin',
      TEAM_MANAGER: '/team-manager',
      PLAYER: '/player',
      FAN: '/fan',
    };
    return roleDashboards[user?.role] || '/dashboard';
  };

  const getRoleColor = (role) => {
    const colors = {
      ADMIN: 'error',
      TEAM_MANAGER: 'warning',
      PLAYER: 'info',
      FAN: 'success',
    };
    return colors[role] || 'default';
  };

  return (
    <AppBar position="static" elevation={2}>
      <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          aria-label="logo"
          onClick={() => handleNavigation('/leagues')}
          sx={{ mr: 2 }}
        >
          <Sports />
        </IconButton>
        
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Sports League Management System
        </Typography>

        {/* Navigation Links */}
        <Box sx={{ display: 'flex', gap: 2, mr: 2 }}>
          <Button color="inherit" onClick={() => handleNavigation('/leagues')}>
            Leagues
          </Button>
          <Button color="inherit" onClick={() => handleNavigation('/teams')}>
            Teams
          </Button>
          <Button color="inherit" onClick={() => handleNavigation('/matches')}>
            Matches
          </Button>
          <Button color="inherit" onClick={() => handleNavigation('/standings')}>
            Standings
          </Button>
        </Box>

        {isAuthenticated ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Chip
              label={user?.role?.replace('_', ' ')}
              color={getRoleColor(user?.role)}
              size="small"
              variant="outlined"
              sx={{ color: 'white', borderColor: 'white' }}
            />
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              color="inherit"
            >
              <Avatar sx={{ width: 32, height: 32 }}>
                {user?.username?.charAt(0).toUpperCase()}
              </Avatar>
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={() => { handleNavigation(getDashboardPath()); handleClose(); }}>
                <Dashboard sx={{ mr: 1 }} />
                Dashboard
              </MenuItem>
              <MenuItem onClick={() => { handleNavigation('/profile'); handleClose(); }}>
                <AccountCircle sx={{ mr: 1 }} />
                Profile
              </MenuItem>
              <MenuItem onClick={() => { handleNavigation('/settings'); handleClose(); }}>
                <Settings sx={{ mr: 1 }} />
                Settings
              </MenuItem>
              <MenuItem onClick={handleLogout}>
                <Logout sx={{ mr: 1 }} />
                Logout
              </MenuItem>
            </Menu>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button color="inherit" onClick={() => handleNavigation('/login')}>
              Login
            </Button>
            <Button
              color="inherit"
              variant="outlined"
              onClick={() => handleNavigation('/register')}
              sx={{ borderColor: 'white', '&:hover': { borderColor: 'white' } }}
            >
              Register
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;