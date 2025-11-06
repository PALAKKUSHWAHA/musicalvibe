import mongoose, { Document, Schema } from 'mongoose';

export interface ITrack extends Document {
    title: string;
    artist: string;
    album: string;
    genre: string;
    mood: string;
    spotifyId: string;
    duration: number; // duration in seconds
    releaseDate: Date;
}

const TrackSchema: Schema = new Schema({
    title: { type: String, required: true },
    artist: { type: String, required: true },
    album: { type: String, required: true },
    genre: { type: String, required: true },
    mood: { type: String, required: true },
    spotifyId: { type: String, required: true, unique: true },
    duration: { type: Number, required: true },
    releaseDate: { type: Date, required: true },
});

export default mongoose.model<ITrack>('Track', TrackSchema);