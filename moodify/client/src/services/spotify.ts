import axios from 'axios';

const SPOTIFY_API_BASE_URL = 'https://api.spotify.com/v1';

export const getAccessToken = async (clientId: string, clientSecret: string) => {
    const response = await axios.post('https://accounts.spotify.com/api/token', null, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Basic ' + btoa(`${clientId}:${clientSecret}`)
        },
        params: {
            grant_type: 'client_credentials'
        }
    });
    return response.data.access_token;
};

export const searchTracks = async (query: string, token: string) => {
    const response = await axios.get(`${SPOTIFY_API_BASE_URL}/search`, {
        headers: {
            'Authorization': `Bearer ${token}`
        },
        params: {
            q: query,
            type: 'track'
        }
    });
    return response.data.tracks.items;
};

export const getTrackDetails = async (trackId: string, token: string) => {
    const response = await axios.get(`${SPOTIFY_API_BASE_URL}/tracks/${trackId}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    return response.data;
};

export const getRecommendations = async (seedTracks: string[], token: string) => {
    const response = await axios.get(`${SPOTIFY_API_BASE_URL}/recommendations`, {
        headers: {
            'Authorization': `Bearer ${token}`
        },
        params: {
            seed_tracks: seedTracks.join(',')
        }
    });
    return response.data.tracks;
};