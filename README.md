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

Leaderboard: the app shows one row per person, with their best score (names are matched ignoring capital letters and extra spaces). It reads the `leaderboard` view in `schema.sql`, which keeps the best score per name, and the page also removes duplicates itself. The board refreshes after every game, when you return to the desk, with the Refresh button, and every 45 seconds while the home screen is open.

What the table allows: anyone with the link can read the top scores and add a score. Nobody can edit or delete scores from the browser. Names are not verified, and a determined person could submit a fake score, so treat the board as friendly competition, not a record.

### Saved progress (name + TDIS number)

The `profiles` table stores XP and badges so people can continue on any device. Progress is found by the **TDIS number** if one is typed (it is hashed with SHA-256 in the browser; the number itself is never stored or shown), otherwise by the **name** (case-insensitive, extra spaces ignored, so it must be typed the same way). A database trigger lets progress only grow: XP never goes down and badges are only added.

Caveats: there is no sign-in, so anyone who knows a name or TDIS number can continue that progress, and the profiles table is readable by anyone with the site's key. Short numeric IDs can be guessed from their hash. Do not treat it as secure identity.

## 2. Vercel

Option A, drag and drop: go to vercel.com/new, choose to upload this folder, and deploy. Framework preset: **Other**. No build command, output directory is the folder root.

Option B, GitHub: put these files in a repo, import the repo in Vercel, framework **Other**, leave build and output blank.

## 3. Updating fees or cases

Fees live in `app.js` in the `FEE` block and in each case's text. Cases are in the `CASES` list. Re-deploy after editing.
