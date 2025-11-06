import { Track, Podcast } from '../server/src/models'; // Adjust the import path as necessary

// Function to extract features from a track
export function extractTrackFeatures(track: Track) {
    return {
        id: track.id,
        name: track.name,
        artist: track.artist,
        album: track.album,
        duration: track.duration,
        mood: track.mood, // Assuming mood is a property of the track
        // Add more features as needed
    };
}

// Function to extract features from a podcast
export function extractPodcastFeatures(podcast: Podcast) {
    return {
        id: podcast.id,
        title: podcast.title,
        host: podcast.host,
        duration: podcast.duration,
        mood: podcast.mood, // Assuming mood is a property of the podcast
        // Add more features as needed
    };
}

// Function to preprocess data for model input
export function preprocessData(data: Array<Track | Podcast>) {
    return data.map(item => {
        if ('artist' in item) {
            return extractTrackFeatures(item as Track);
        } else {
            return extractPodcastFeatures(item as Podcast);
        }
    });
}