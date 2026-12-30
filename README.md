# Himanshu | Portfolio

## Run locally (Windows)
1. Extract this ZIP.
2. Double-click `setup.bat`, then `start.bat`.
3. Open http://localhost:5173

## Deploy as one public website on Render
Create a **Web Service** from this project repository (after pushing the extracted folder contents to GitHub).

- Root Directory: `.` (leave blank)
- Build Command: `npm install --prefix client && npm run build --prefix client && npm install --prefix server`
- Start Command: `npm start --prefix server`

Set these environment variables in Render:
- `JWT_SECRET`: a long random secret (do not reuse the example)
- `ADMIN_USERNAME`: your chosen admin username
- `ADMIN_PASSWORD`: a strong admin password
- `CLIENT_ORIGIN`: your Render service URL, e.g. `https://your-service.onrender.com`
- `DB_PATH`: `/var/data/portfolio.sqlite` (only if you attach a persistent disk mounted at `/var/data`)

For persistent admin edits, attach a Render persistent disk mounted at `/var/data`. Without persistent storage, SQLite changes can be lost when the service restarts or redeploys. The public portfolio can still load with the built-in starter content.

After deployment, the same URL serves the portfolio and `/admin` serves the admin login. No local `start.bat` is needed for visitors.
