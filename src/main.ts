import { resolve } from 'path';

import { config } from 'dotenv';

if (process.env.NODE_ENV !== 'production') {
    config({
        path: resolve(__dirname, '.env'),
        quiet: true,
    });
}

void (async () => {
    const { startServer } = await import('./appServer');

    await startServer();
})();
