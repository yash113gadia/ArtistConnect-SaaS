import { Schema, model } from 'mongoose';

interface IReview {
  _id: string;
  booking_id: string;
  artist_id: string;
  client_id: string;
  rating: number;
  comment: string;
  created_at: Date;
  updated_at: Date;
}

const reviewSchema = new Schema<IReview>(
  {
    booking_id: { type: String, required: true },
    artist_id: { type: String, required: true },
    client_id: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: '' }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default model<IReview>('Review', reviewSchema);
