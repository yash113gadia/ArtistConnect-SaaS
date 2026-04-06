import { Schema, model } from 'mongoose';

interface IArtist {
  _id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
  bio: string;
  category: string;
  rating: number;
  reviews_count: number;
  hourly_rate: number;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  services: string[];
  portfolio: Array<{
    title: string;
    description: string;
    image_url: string;
    category: string;
  }>;
  verified: boolean;
  is_artist: boolean;
  created_at: Date;
  updated_at: Date;
}

const artistSchema = new Schema<IArtist>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatar: { type: String, default: '' },
    bio: { type: String, default: '' },
    category: { type: String, default: '' },
    rating: { type: Number, default: 0 },
    reviews_count: { type: Number, default: 0 },
    hourly_rate: { type: Number, default: 50 },
    location: {
      latitude: { type: Number, default: 0 },
      longitude: { type: Number, default: 0 },
      address: { type: String, default: '' }
    },
    services: { type: [String], default: [] },
    portfolio: { type: [Object], default: [] },
    verified: { type: Boolean, default: false },
    is_artist: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default model<IArtist>('Artist', artistSchema);
