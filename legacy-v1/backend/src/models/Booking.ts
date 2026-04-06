import { Schema, model } from 'mongoose';

interface IBooking {
  _id: string;
  client_id: string;
  artist_id: string;
  service_type: string;
  date: string;
  time: string;
  location: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  amount: number;
  notes: string;
  created_at: Date;
  updated_at: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    client_id: { type: String, required: true },
    artist_id: { type: String, required: true },
    service_type: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    location: { type: String, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending'
    },
    amount: { type: Number, required: true },
    notes: { type: String, default: '' }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default model<IBooking>('Booking', bookingSchema);
