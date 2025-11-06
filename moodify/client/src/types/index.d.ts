interface User {
    id: string;
    name: string;
    email: string;
    mood: string;
}

interface Track {
    id: string;
    name: string;
    artist: string;
    album: string;
    uri: string;
}

interface Podcast {
    id: string;
    title: string;
    host: string;
    description: string;
    uri: string;
}

interface Recommendation {
    userId: string;
    tracks: Track[];
    podcasts: Podcast[];
}

interface MoodRecommendation {
    mood: string;
    recommendations: Recommendation[];
}