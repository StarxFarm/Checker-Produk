# Deploy Sugar Checker

## If cPanel HAS "Setup Node.js App"

1. Upload & extract project into e.g. `/home/USER/apps/sugar-checker`.
2. Open **Setup Node.js App** → Create Application:
   - **Node.js**: 18+
   - **Application root**: `apps/sugar-checker`
   - **Startup file**: `backend/app.js`
   - **Environment variables**: set `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `PORT`, `CORS_ORIGINS`
3. Click **Run NPM Install** then **Restart Application**.
4. Serve frontend:
   - Option A: Upload `frontend/public/*` to `public_html/` on the same cPanel account.
   - Option B: Keep frontend served by Express (already enabled) and point a subdomain via proxy to the Node port (if hosting supports).

## If cPanel does NOT have Node.js

- Deploy backend to a Node-friendly host (Render/Railway/VPS).
- In cPanel, use **Remote MySQL** to whitelist the backend server IP.
- In `frontend/public/index.html`, set:
  ```html
  <script>window.__API_BASE__='https://your-backend-domain.com';</script>
  ```

## Local development

```
cp .env.example .env  # fill values
npm install
npm run dev
# Open http://localhost:3000 or open frontend/public/index.html with API_BASE set
```
