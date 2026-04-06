import { Router, Request, Response } from 'express';
import Artist from '../models/Artist.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

// Get all artists with filters
router.get('/', async (req: Request, res: Response) => {
  try {
    const { query, location, category, sortBy } = req.query;
    let filter: any = {};

    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: 'i' } },
        { bio: { $regex: query, $options: 'i' } },
        { services: { $in: [new RegExp(query as string, 'i')] } }
      ];
    }

    if (category) {
      filter.category = category;
    }

    let sort: any = {};
    switch (sortBy) {
      case 'price-low':
        sort.hourly_rate = 1;
        break;
      case 'price-high':
        sort.hourly_rate = -1;
        break;
      case 'reviews':
        sort.reviews_count = -1;
        break;
      case 'rating':
      default:
        sort.rating = -1;
        break;
    }

    const artists = await Artist.find(filter).sort(sort).limit(20);
    res.json(artists);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch artists' });
  }
});

// Get single artist
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const artist = await Artist.findById(req.params.id);
    if (!artist) {
      return res.status(404).json({ error: 'Artist not found' });
    }
    res.json(artist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch artist' });
  }
});

// Update artist profile
router.put('/:id', authMiddleware, async (req: Request, res: Response) => {
  try {
    const artist = await Artist.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(artist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update artist' });
  }
});

export default router;
