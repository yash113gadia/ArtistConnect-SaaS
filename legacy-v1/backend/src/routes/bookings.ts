import { Router, Request, Response } from 'express';
import Booking from '../models/Booking.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

// Get user's bookings
router.get('/', authMiddleware, async (req: Request, res: Response) => {
  try {
    const bookings = await Booking.find({
      $or: [
        { client_id: (req as any).userId },
        { artist_id: (req as any).userId }
      ]
    }).sort({ created_at: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// Create booking
router.post('/', authMiddleware, async (req: Request, res: Response) => {
  try {
    const booking = new Booking({
      ...req.body,
      client_id: (req as any).userId
    });

    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// Update booking
router.patch('/:id', authMiddleware, async (req: Request, res: Response) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update booking' });
  }
});

// Cancel booking
router.delete('/:id', authMiddleware, async (req: Request, res: Response) => {
  try {
    await Booking.findByIdAndUpdate(req.params.id, { status: 'cancelled' });
    res.json({ message: 'Booking cancelled' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
});

export default router;
