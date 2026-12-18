import app from './app';
import { config, describeConfig } from './config';
import { describeError } from './errors';

/**
 * Long-running server for local development (`npm run dev` / `npm start`).
 *
 * Production runs on Vercel, where api/index.ts exports the same `app` as a
 * serverless function and Vercel owns the listening socket. Keeping listen()
 * out of app.ts is what lets both entry points share one Express app.
 */
function start() {
  try {
    // Touching `config` here forces env validation to run at boot, so a missing
    // variable is a loud startup crash rather than a 500 on the first request.
    const summary = describeConfig();

    app.listen(config.port, () => {
      console.log(`CricOracle listening on port ${config.port}`);
      console.log(`  config: ${JSON.stringify(summary)}`);
      if (!summary.crawlProtected) {
        console.warn('  WARNING: CRAWL_SECRET unset -- /crawl is disabled until you set it.');
      }
      if (!summary.serviceRoleConfigured) {
        console.warn('  WARNING: SUPABASE_SERVICE_ROLE_KEY unset -- indexing will fail once RLS is enabled.');
      }
    });
  } catch (err) {
    console.error(`Startup failed: ${describeError(err)}`);
    process.exit(1);
  }
}

start();
