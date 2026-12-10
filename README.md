# Counter Desk Trainer: deploy guide

A static web app (no build step). Folder contents:

| File | What it is |
|---|---|
| `index.html`, `app.js`, `dc-mini.js` | The trainer itself |
| `config.js` | Where you paste your Supabase URL and publishable key |
| `supabase/schema.sql` | The shared leaderboard table and its security rules |
| `vercel.json` | Vercel settings (nothing to change) |

## 1. Supabase (already set up)

A Supabase project named `counter-desk-trainer` was created, the `scores` table from `supabase/schema.sql` was applied, and `config.js` already holds its URL and publishable key. Nothing to do here unless you move to a different project: in that case run `schema.sql` in the SQL editor and paste the new URL and publishable (anon) key into `config.js`. Never put the `service_role` key in this folder.

What the table allows: anyone with the link can read the top scores and add a score. Nobody can edit or delete scores from the browser. Names are not verified, and a determined person could submit a fake score, so treat the board as friendly competition, not a record.

## 2. Vercel

Option A, drag and drop: go to vercel.com/new, choose to upload this folder, and deploy. Framework preset: **Other**. No build command, output directory is the folder root.

Option B, GitHub: put these files in a repo, import the repo in Vercel, framework **Other**, leave build and output blank.

## 3. Updating fees or cases

Fees live in `app.js` in the `FEE` block and in each case's text. Cases are in the `CASES` list. Re-deploy after editing.
