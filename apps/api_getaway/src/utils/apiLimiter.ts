import { Request } from 'express';
import { ipKeyGenerator, rateLimit } from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: (req: Request) => (req.user ? 1000 : 100),
  message: { error: 'Too many requests, please try again later!' },
  standardHeaders: true,
  legacyHeaders: true,
  keyGenerator: (req: Request) => {
    const ip = req.ip ?? req.socket.remoteAddress ?? '';
    return ipKeyGenerator(ip);
  },
});

export default limiter;
