const API_URL = import.meta.env.VITE_API_URL || ' https://event-management-system-backend-2pgl.onrender.com/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
  return {
    'Content-Type': 'application/json',
    ...(user.token && { Authorization: `Bearer ${user.token}` })
  };
};

// Auth API
export const authAPI = {
  login: async (email, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Login failed');
    }
    return response.json();
  },

  register: async (userData) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Registration failed');
    }
    return response.json();
  },

  getProfile: async () => {
    const response = await fetch(`${API_URL}/auth/profile`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch profile');
    }
    return response.json();
  }
};

// Venue API
export const venueAPI = {
  getAll: async () => {
    const response = await fetch(`${API_URL}/venues`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch venues');
    }
    return response.json();
  },

  getAllForAdmin: async () => {
    const response = await fetch(`${API_URL}/venues/all`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch venues');
    }
    return response.json();
  },

  getMyVenues: async () => {
    const response = await fetch(`${API_URL}/venues/my-venues`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch your venues');
    }
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_URL}/venues/${id}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch venue');
    }
    return response.json();
  },

  create: async (venueData) => {
    const response = await fetch(`${API_URL}/venues`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(venueData)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create venue');
    }
    return response.json();
  },

  update: async (id, venueData) => {
    const response = await fetch(`${API_URL}/venues/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(venueData)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update venue');
    }
    return response.json();
  },

  updateStatus: async (id, status) => {
    const response = await fetch(`${API_URL}/venues/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update venue status');
    }
    return response.json();
  },

  delete: async (id) => {
    const response = await fetch(`${API_URL}/venues/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to delete venue');
    }
    return response.json();
  },

  addReview: async (id, reviewData) => {
    const response = await fetch(`${API_URL}/venues/${id}/reviews`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(reviewData)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to add review');
    }
    return response.json();
  }
};

// Booking API
export const bookingAPI = {
  getAll: async () => {
    const response = await fetch(`${API_URL}/bookings`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch bookings');
    }
    return response.json();
  },

  getAllForAdmin: async () => {
    const response = await fetch(`${API_URL}/bookings/all`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch bookings');
    }
    return response.json();
  },

  getForManager: async () => {
    const response = await fetch(`${API_URL}/bookings/manager`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch bookings');
    }
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_URL}/bookings/${id}`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch booking');
    }
    return response.json();
  },

  create: async (bookingData) => {
    const response = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(bookingData)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create booking');
    }
    return response.json();
  },

  updateStatus: async (id, status) => {
    const response = await fetch(`${API_URL}/bookings/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update booking status');
    }
    return response.json();
  },

  cancel: async (id) => {
    const response = await fetch(`${API_URL}/bookings/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to cancel booking');
    }
    return response.json();
  }
};
