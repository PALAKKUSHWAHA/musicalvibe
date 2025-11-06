import mongoose, { Document, Schema } from 'mongoose';

export interface IPodcast extends Document {
    title: string;
    description: string;
    url: string;
    moodTags: string[];
    createdAt: Date;
}

const PodcastSchema: Schema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    url: { type: String, required: true },
    moodTags: { type: [String], required: true },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IPodcast>('Podcast', PodcastSchema);