import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
} from '@mui/material';

const PlayerDashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Player Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Player Statistics
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Welcome to the player dashboard. Player statistics and features coming soon.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default PlayerDashboard;