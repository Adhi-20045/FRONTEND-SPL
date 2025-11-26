import React from 'react';
import {
  Container,
  Typography,
  Box,
} from '@mui/material';

const StandingsPage = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Standings
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Coming Soon - League tables and team rankings
        </Typography>
      </Box>
    </Container>
  );
};

export default StandingsPage;