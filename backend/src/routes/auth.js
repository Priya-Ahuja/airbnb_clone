import { Router } from 'express';

const router = Router();

router.post('/signup', (req, res) => {
  // TODO: validate input, hash password, store user, issue JWT
  res.json({ message: 'signup placeholder', payload: req.body });
});

router.post('/login', (req, res) => {
  // TODO: validate credentials, issue JWT
  res.json({ message: 'login placeholder', payload: req.body });
});

export default router;

