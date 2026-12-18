/**
 * Vercel serverless entry point.
 *
 * An Express app is already a (req, res) handler, so the whole backend deploys
 * as this one function. vercel.json rewrites /query, /health and /crawl here;
 * everything else is the static page in public/, served from Vercel's CDN.
 */
import app from '../src/app';

export default app;
