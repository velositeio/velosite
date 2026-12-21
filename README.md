# Velosite: website and booking backend

When a client books a call on the site:

1. The booking is saved to your Supabase database (`bookings` table).
2. The client gets a confirmation email from velositeio@gmail.com.
3. You get a "New booking" email with all their details.

## Project structure

```
public/               the website (index.html, work/ demo sites, work/thumbs/ screenshots)
api/book.js           booking endpoint: POST /api/book
lib/                  config, validation, database, email and email templates
supabase/schema.sql   database table
server.js             local server (also runs on Render or Railway)
vercel.json           Vercel settings
.env.example          every setting the backend needs
```

## 1. Database (Supabase, free plan)

1. Create a project at https://supabase.com.
2. Open **SQL Editor**, paste the contents of `supabase/schema.sql` and click **Run**.
3. Open **Project Settings → API keys** and copy:
   - the Project URL into `SUPABASE_URL`
   - the `service_role` key (or the newer secret key) into `SUPABASE_SERVICE_ROLE_KEY`

Keep this key secret. It only lives on the server, never in the website code.

## 2. Email from velositeio@gmail.com (Gmail SMTP)

1. Turn on **2-Step Verification** for velositeio@gmail.com.
2. Go to https://myaccount.google.com/apppasswords and create an app password named "Velosite".
3. Set `SMTP_USER=velositeio@gmail.com` and `SMTP_PASS` to the 16-character app password, without spaces.

A regular Gmail account can send about 500 emails a day, which is plenty for bookings.

## 3. Run it on your computer

```
npm install
copy .env.example .env
npm start
```

Then open http://localhost:3000. To test the database and Gmail on their own, run `npm run check`.

Before you add any keys, everything still works locally. Bookings are saved to `data/bookings.json`, and emails are saved as previews in `data/mail/`.

## 4. Go live on Vercel with velosite.io

1. Push this folder to a private GitHub repository.
2. On https://vercel.com click **Add New → Project** and import the repository. Choose the framework preset **Other**.
3. In **Settings → Environment Variables**, add every line from `.env.example` with your real values.
4. Deploy. Then open **Settings → Domains**, add `velosite.io` and follow the DNS steps at your domain registrar.

## Managing bookings

Open Supabase **Table Editor → bookings**. Each row shows whether the confirmation email was sent. Change `status` to `confirmed`, `done` or `cancelled` as you go.

## Changing prices or contact details

- **Prices:** in `public/index.html`, edit the `data-inr` values in the pricing section. They're in rupees and convert to every currency automatically.
- **Contact details shown on the site:** edit `CONTACT` at the top of the script in `public/index.html`.
- **Contact details in emails:** edit `OWNER_EMAIL`, `OWNER_PHONE` and `SITE_URL` in `.env`.
