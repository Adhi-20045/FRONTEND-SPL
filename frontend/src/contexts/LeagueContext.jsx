import React, { createContext, useContext, useReducer } from 'react';

const LeagueContext = createContext();

const initialState = {
  currentLeague: null,
  leagues: [],
  teams: [],
  matches: [],
  standings: [],
  loading: false,
  error: null,
};

const leagueReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'SET_CURRENT_LEAGUE':
      return { ...state, currentLeague: action.payload };
    case 'SET_LEAGUES':
      return { ...state, leagues: action.payload, loading: false };
    case 'SET_TEAMS':
      return { ...state, teams: action.payload, loading: false };
    case 'SET_MATCHES':
      return { ...state, matches: action.payload, loading: false };
    case 'SET_STANDINGS':
      return { ...state, standings: action.payload, loading: false };
    case 'ADD_LEAGUE':
      return { ...state, leagues: [...state.leagues, action.payload] };
    case 'UPDATE_LEAGUE':
      return {
        ...state,
        leagues: state.leagues.map(league =>
          league.id === action.payload.id ? action.payload : league
        ),
      };
    case 'DELETE_LEAGUE':
      return {
        ...state,
        leagues: state.leagues.filter(league => league.id !== action.payload),
      };
    case 'UPDATE_MATCH_SCORE':
      return {
        ...state,
        matches: state.matches.map(match =>
          match.id === action.payload.id
            ? { ...match, homeScore: action.payload.homeScore, awayScore: action.payload.awayScore }
            : match
        ),
      };
    default:
      return state;
  }
};

export const LeagueProvider = ({ children }) => {
  const [state, dispatch] = useReducer(leagueReducer, initialState);

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const setCurrentLeague = (league) => {
    dispatch({ type: 'SET_CURRENT_LEAGUE', payload: league });
  };

  const setLeagues = (leagues) => {
    dispatch({ type: 'SET_LEAGUES', payload: leagues });
  };

  const setTeams = (teams) => {
    dispatch({ type: 'SET_TEAMS', payload: teams });
  };

  const setMatches = (matches) => {
    dispatch({ type: 'SET_MATCHES', payload: matches });
  };

  const setStandings = (standings) => {
    dispatch({ type: 'SET_STANDINGS', payload: standings });
  };

  const addLeague = (league) => {
    dispatch({ type: 'ADD_LEAGUE', payload: league });
  };

  const updateLeague = (league) => {
    dispatch({ type: 'UPDATE_LEAGUE', payload: league });
  };

  const deleteLeague = (leagueId) => {
    dispatch({ type: 'DELETE_LEAGUE', payload: leagueId });
  };

  const updateMatchScore = (matchId, homeScore, awayScore) => {
    dispatch({
      type: 'UPDATE_MATCH_SCORE',
      payload: { id: matchId, homeScore, awayScore },
    });
  };

  const value = {
    ...state,
    setLoading,
    setError,
    clearError,
    setCurrentLeague,
    setLeagues,
    setTeams,
    setMatches,
    setStandings,
    addLeague,
    updateLeague,
    deleteLeague,
    updateMatchScore,
  };

  return <LeagueContext.Provider value={value}>{children}</LeagueContext.Provider>;
};

export const useLeague = () => {
  const context = useContext(LeagueContext);
  if (!context) {
    throw new Error('useLeague must be used within a LeagueProvider');
  }
  return context;
};