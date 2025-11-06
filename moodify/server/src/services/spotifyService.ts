import axios from 'axios';

const SPOTIFY_API_BASE_URL = 'https://api.spotify.com/v1';

export const getAccessToken = async (clientId: string, clientSecret: string) => {
    const response = await axios.post('https://accounts.spotify.com/api/token', null, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Basic ' + Buffer.from(`${clientId}:${clientSecret}`).toString('base64'),
        },
        params: {
            grant_type: 'client_credentials',
        },
    });
    return response.data.access_token;
};

export const searchTracks = async (accessToken: string, query: string) => {
    const response = await axios.get(`${SPOTIFY_API_BASE_URL}/search`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        },
        params: {
            q: query,
            type: 'track',
        },
    });
    return response.data.tracks.items;
};

export const getTrackDetails = async (accessToken: string, trackId: string) => {
    const response = await axios.get(`${SPOTIFY_API_BASE_URL}/tracks/${trackId}`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        },
    });
    return response.data;
};

export const getRecommendations = async (accessToken: string, seedTracks: string[], mood: string) => {
    const response = await axios.get(`${SPOTIFY_API_BASE_URL}/recommendations`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        },
        params: {
            seed_tracks: seedTracks.join(','),
            mood: mood,
        },
    });
    return response.data.tracks;
};