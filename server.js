/**
 * Production startup file for Phusion Passenger (cPanel "Setup Node.js App").
 *
 * cPanel runs this file with Node. It boots Next.js in production mode and
 * listens on the port/socket Passenger provides via process.env.PORT.
 *
 * Prerequisites on the server:
 *   1) npm install         (installs deps + correct Linux Prisma engine)
 *   2) npx prisma generate && npx prisma db push && npm run db:seed
 *   3) npm run build       (creates the .next production build)
 * Then set this file (server.js) as the app's "Startup File" in cPanel.
 */
const { createServer } = require("http");
const next = require("next");

const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();
const port = process.env.PORT || 3000;

app
  .prepare()
  .then(() => {
    createServer((req, res) => handle(req, res)).listen(port, () => {
      console.log(`> Freelancer site ready on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start Next.js server:", err);
    process.exit(1);
  });
