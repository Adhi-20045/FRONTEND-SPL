import api from './api';

export const leagueService = {
  // Public endpoints
  getActiveLeagues: async () => {
    const response = await api.get('/public/leagues');
    return response.data;
  },

  getLeague: async (id) => {
    const response = await api.get(`/public/leagues/${id}`);
    return response.data;
  },

  getCurrentLeagues: async () => {
    const response = await api.get('/public/leagues/current');
    return response.data;
  },

  getLeaguesBySport: async (sportType) => {
    const response = await api.get(`/public/leagues/sport/${sportType}`);
    return response.data;
  },

  // Admin endpoints
  getAllLeagues: async (page = 0, size = 10) => {
    const response = await api.get(`/admin/leagues?page=${page}&size=${size}`);
    return response.data;
  },

  createLeague: async (leagueData) => {
    const response = await api.post('/admin/leagues', leagueData);
    return response.data;
  },

  updateLeague: async (id, leagueData) => {
    const response = await api.put(`/admin/leagues/${id}`, leagueData);
    return response.data;
  },

  deleteLeague: async (id) => {
    await api.delete(`/admin/leagues/${id}`);
  },

  updateLeagueStatus: async (id, status) => {
    await api.put(`/admin/leagues/${id}/status?status=${status}`);
  },

  searchLeagues: async (keyword) => {
    const response = await api.get(`/admin/search/leagues?keyword=${keyword}`);
    return response.data;
  },
};