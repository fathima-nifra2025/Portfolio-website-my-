import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function localContactApiPlugin() {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      for (const key of [
        'GMAIL_USER',
        'GMAIL_APP_PASSWORD',
        'CONTACT_RECIPIENT_EMAIL',
        'SMTP_HOST',
        'SMTP_PORT',
        'SMTP_SECURE',
      ]) {
        if (env[key] && !process.env[key]) {
          process.env[key] = env[key];
        }
      }

      server.middlewares.use('/api/contact', async (req, res) => {
        try {
          const { default: contactHandler } = await import('./api/contact.js');
          await contactHandler(req, res);
        } catch (error) {
          console.error('Local /api/contact error:', error);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              ok: false,
              error: 'Local email handler failed to load.',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localContactApiPlugin()],
});
