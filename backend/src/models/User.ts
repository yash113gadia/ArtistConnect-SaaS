import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  firebaseUid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  plan: 'free' | 'pro' | 'business';
  creditsRemaining: number;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    firebaseUid: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, unique: true },
    displayName: { type: String, required: true },
    photoURL: { type: String },
    plan: { type: String, enum: ['free', 'pro', 'business'], default: 'free' },
    creditsRemaining: { type: Number, default: 3 },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', userSchema);
