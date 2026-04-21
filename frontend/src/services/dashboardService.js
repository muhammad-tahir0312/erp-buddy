import { buildApiUrl } from '../config/apiBase';

export async function getDashboardStats() {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found. Please log in again.');
    }
    
    const url = buildApiUrl('/dashboard/stats');
    console.log('Fetching dashboard stats from:', url);
    
    const res = await fetch(url, {
      method: 'GET',
      credentials: 'include',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
    });
    
    console.log('Dashboard response status:', res.status);
    
    // Handle 401/403 Unauthorized/Forbidden
    if (res.status === 401 || res.status === 403) {
      localStorage.removeItem('token');
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      localStorage.removeItem('user_data');
      window.location.href = '/login';
      return;
    }
    
    if (!res.ok) {
      let errorMsg = `HTTP ${res.status}`;
      try {
        const errorData = await res.json();
        errorMsg = errorData.message || errorMsg;
      } catch (e) {
        // If response is not JSON, just use status
      }
      throw new Error(errorMsg);
    }
    
    const data = await res.json();
    console.log('Dashboard stats response:', data);
    return data;
  } catch (error) {
    console.error('Dashboard stats error:', error);
    throw error;
  }
}