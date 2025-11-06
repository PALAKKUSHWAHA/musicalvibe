import { Schema, model } from 'mongoose';

const recommendationSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  mood: {
    type: String,
    required: true,
  },
  recommendations: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Track',
    },
    {
      type: Schema.Types.ObjectId,
      ref: 'Podcast',
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Recommendation = model('Recommendation', recommendationSchema);

export default Recommendation;