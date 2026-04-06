import mongoose from 'mongoose';

export async function connectDatabase(): Promise<void> {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/qlaa';

  try {
    await mongoose.connect(uri);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('⚠ MongoDB connection failed:', (error as Error).message);
    console.error('  Make sure MongoDB is running or set MONGODB_URI in .env');
    console.error('  Server will start but database operations will fail.');
  }

  mongoose.connection.on('error', (err) => {
    console.error('MongoDB error:', err);
  });
}
