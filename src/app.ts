import express from 'express';
import AdminJS from 'adminjs';
import { buildAuthenticatedRouter } from '@adminjs/express';

import provider from './admin/auth-provider.js';
import options from './admin/options.js';
import initializeDb from './db/index.js';

const port = process.env.PORT || 3000;

const start = async () => {
  const app = express();

  await initializeDb();

  const admin = new AdminJS(options);

  if (process.env.NODE_ENV === 'production') {
    await admin.initialize();
  } else {
    admin.watch();
  }

  const router = buildAuthenticatedRouter(
    admin,
    {
      cookiePassword: process.env.COOKIE_SECRET,
      cookieName: 'adminjs',
      provider,
    },
    null,
    {
      secret: process.env.COOKIE_SECRET,
      saveUninitialized: true,
      resave: true,
    }
  );

  app.get(admin.options.loginPath, async (req, res, next) => {
    // Check if this is a Keycloak callback with authorization code
    if (req.query.code) {
      // Instead of handling authentication manually, create a form that POSTs to AdminJS
      // This way AdminJS handles the session properly
      const html = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Processing Login...</title>
        </head>
        <body>
          <div style="text-align: center; margin-top: 50px;">
            <h2>Processing your login...</h2>
            <p>Please wait while we complete your authentication.</p>
          </div>
          <form id="loginForm" method="POST" action="${admin.options.rootPath}/login" style="display: none;">
            <input type="hidden" name="code" value="${req.query.code}" />
            <input type="hidden" name="redirectUri" value="http://localhost:3000${admin.options.rootPath}/login" />
          </form>
          <script>
            document.getElementById('loginForm').submit();
          </script>
        </body>
        </html>
      `;

      return res.send(html);
    }

    // If no code, continue to the normal AdminJS login flow
    return next();
  });

  app.get(admin.options.logoutPath, async (req, res) => {
    // Destroy the session and redirect to the login page
    const logoutUrl = await provider.handleLogout({ req, res });
    console.log('Logout URL:', logoutUrl);
    const session = (req as any).session;

    if (session && typeof session.destroy === 'function') {
      session.destroy(() => {
        res.redirect(logoutUrl);
      });
    } else {
      res.redirect(logoutUrl);
    }
  });

  app.use(admin.options.rootPath, router);

  app.listen(port, () => {
    process.stdout.write(`AdminJS available at http://localhost:${port}${admin.options.rootPath}\n`);
  });

  return app;
};

start();
