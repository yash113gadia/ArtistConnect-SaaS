import { Router, Request, Response } from 'express';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Artist from '../models/Artist.js';

const router = Router();

const generateToken = (userId: string) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: '7d'
  });
};

// Register
router.post('/signup', async (req: Request, res: Response) => {
  try {
    const { name, email, password, is_artist } = req.body;

    // Check if user exists
    const existingArtist = await Artist.findOne({ email });
    if (existingArtist) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcryptjs.hash(password, 10);

    // Create new user
    const artist = new Artist({
      name,
      email,
      password: hashedPassword,
      is_artist
    });

    await artist.save();

    const token = generateToken(artist._id.toString());
    res.status(201).json({
      token,
      user: {
        id: artist._id,
        name: artist.name,
        email: artist.email,
        is_artist: artist.is_artist
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Find user
    const artist = await Artist.findOne({ email });
    if (!artist) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check password
    const isValid = await bcryptjs.compare(password, artist.password);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(artist._id.toString());
    res.json({
      token,
      user: {
        id: artist._id,
        name: artist.name,
        email: artist.email,
        is_artist: artist.is_artist
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

export default router;
