// Vercel Function: POST /api/subscribe
import { handleSubscribe } from '../lib/subscribe.js';

export const POST = (request) => handleSubscribe(request, process.env);
