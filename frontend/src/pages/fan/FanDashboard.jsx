import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
} from '@mui/material';

const FanDashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Fan Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Your Favorite Teams & Leagues
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Welcome to the fan dashboard. Follow your favorite teams and get updates on matches.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default FanDashboard;