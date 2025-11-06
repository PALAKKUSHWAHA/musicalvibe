// This file defines TypeScript types used in the server-side application.

export interface User {
    id: string;
    username: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Track {
    id: string;
    title: string;
    artist: string;
    album: string;
    duration: number;
    spotifyId: string;
}

export interface Podcast {
    id: string;
    title: string;
    host: string;
    description: string;
    duration: number;
    spotifyId: string;
}

export interface Recommendation {
    id: string;
    userId: string;
    trackIds: string[];
    podcastIds: string[];
    mood: string;
    createdAt: Date;
}