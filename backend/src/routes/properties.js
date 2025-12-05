import { Router } from 'express';

const router = Router();

// Mock data for early UI wiring
const sampleProperties = [
  {
    id: 'prop_1',
    title: 'Cozy studio in downtown',
    city: 'San Francisco',
    pricePerNight: 180,
  },
  {
    id: 'prop_2',
    title: 'Beachfront escape',
    city: 'San Diego',
    pricePerNight: 240,
  },
];

router.get('/', (_req, res) => {
  res.json({ data: sampleProperties });
});

router.get('/:id', (req, res) => {
  const property = sampleProperties.find((p) => p.id === req.params.id);
  if (!property) {
    return res.status(404).json({ error: { message: 'Property not found' } });
  }
  return res.json({ data: property });
});

export default router;

