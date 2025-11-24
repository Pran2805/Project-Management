import rateLimit from 'express-rate-limit';
import {RateLimiterMemory } from 'rate-limiter-flexible'

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
    message: 'Too many requests from this IP, please try again later'
});
const rateLimiter = new RateLimiterMemory({
  points: 5,       // 5 requests
  duration: 10,    // per 10 seconds
  blockDuration: 30 // block for 30 seconds if limit is exceeded
});

export {
    limiter,
    rateLimiter
}