import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

export const getRecommendations = async (mood: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/recommend`, { params: { mood } });
        return response.data;
    } catch (error) {
        console.error('Error fetching recommendations:', error);
        throw error;
    }
};

export const getUserPreferences = async (userId: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/user/preferences`, { params: { userId } });
        return response.data;
    } catch (error) {
        console.error('Error fetching user preferences:', error);
        throw error;
    }
};

export const updateUserPreferences = async (userId: string, preferences: any) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/user/preferences`, { userId, preferences });
        return response.data;
    } catch (error) {
        console.error('Error updating user preferences:', error);
        throw error;
    }
};