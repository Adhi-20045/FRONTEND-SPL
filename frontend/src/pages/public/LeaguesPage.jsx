import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Box,
  Chip,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Sports, CalendarToday, Group } from '@mui/icons-material';
import { leagueService } from '../../services/leagueService';
import { useNavigate } from 'react-router-dom';

const LeaguesPage = () => {
  const [leagues, setLeagues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLeagues = async () => {
      try {
        setLoading(true);
        const data = await leagueService.getActiveLeagues();
        setLeagues(data);
      } catch (err) {
        setError('Failed to load leagues. Please try again later.');
        console.error('Error fetching leagues:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeagues();
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      ACTIVE: 'success',
      UPCOMING: 'warning',
      COMPLETED: 'default',
      SUSPENDED: 'error',
    };
    return colors[status] || 'default';
  };

  const getSportIcon = (sportType) => {
    // You can customize this with different icons for different sports
    return <Sports />;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'TBD';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Page Header */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Sports Leagues
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Discover and follow your favorite sports leagues
        </Typography>
      </Box>

      {/* Leagues Grid */}
      {leagues.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Sports sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h5" color="text.secondary" gutterBottom>
            No Active Leagues
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Check back later for upcoming leagues and tournaments.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {leagues.map((league) => (
            <Grid item xs={12} sm={6} md={4} key={league.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    cursor: 'pointer',
                  },
                }}
                onClick={() => navigate(`/leagues/${league.id}`)}
              >
                {league.logo && (
                  <CardMedia
                    component="img"
                    height="140"
                    image={league.logo}
                    alt={league.name}
                    sx={{ objectFit: 'cover' }}
                  />
                )}
                
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    {getSportIcon(league.sportType)}
                    <Typography variant="h6" component="h2" sx={{ ml: 1, flexGrow: 1 }}>
                      {league.name}
                    </Typography>
                    <Chip
                      label={league.status}
                      color={getStatusColor(league.status)}
                      size="small"
                    />
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {league.description || 'No description available'}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Sports sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary">
                      {league.sportType?.replace('_', ' ')}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <CalendarToday sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(league.startDate)} - {formatDate(league.endDate)}
                    </Typography>
                  </Box>

                  {league.season && (
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Group sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        Season: {league.season}
                      </Typography>
                    </Box>
                  )}

                  <Button
                    variant="outlined"
                    fullWidth
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/leagues/${league.id}`);
                    }}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default LeaguesPage;