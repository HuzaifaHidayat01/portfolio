# Huzaifa Hidayat – Portfolio (Next.js + Supabase)

## 1. Install tools (one time)
Install Node.js LTS (nodejs.org), Git (git-scm.com) and VS Code. Make free accounts at supabase.com, github.com and vercel.com.

## 2. Create the Supabase backend
1. Supabase > New project (save the database password).
2. Authentication > Users > Add user > "Create new user". Enter YOUR email and a strong password, tick "Auto Confirm User". This is your admin login.
3. Authentication > Sign In / Providers > Email: turn OFF "Allow new users to sign up" so nobody else can register.
4. Open `supabase/schema.sql`, replace `YOUR_ADMIN_EMAIL` with the same email, copy everything into SQL Editor > New query > Run. This creates the projects table, the file bucket and the security rules (only your email can add, edit or delete; visitors can only read published projects).
5. Project Settings > API: copy the Project URL and the anon public key.

## 3. Run it on your computer
```
cd huzaifa-portfolio
copy .env.example .env.local     (Mac/Linux: cp .env.example .env.local)
```
Paste the URL and anon key into `.env.local`, then:
```
npm install
npm run dev
```
Open http://localhost:3000. Admin is at http://localhost:3000/admin.

## 4. Personalise
Edit `lib/config.ts` for email, LinkedIn, WhatsApp number, categories and service text. Put your CV at `public/cv.pdf`.

## 5. Deploy free
1. github.com > New repository (e.g. `portfolio`), then in the project folder:
```
git init
git add .
git commit -m "first version"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```
2. vercel.com > Add New > Project > import the repo.
3. Under Environment Variables add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (same values as `.env.local`). Click Deploy.
4. Your site is live at `your-project.vercel.app`. Supabase > Authentication > URL Configuration: set Site URL to that address.

## 6. Using the admin dashboard
Go to `your-site/admin` (or the small Admin link in the footer) and sign in.
- Add project: fill the form, choose images and PDFs (several allowed), tick "Publish on website", click Add project.
- Edit: click Edit on a project, change anything, remove old files with ×, Save changes.
- Unpublish: hides it from visitors without deleting it. Delete removes it permanently.
Changes appear on the public site within about 30 seconds. No code editing needed.

## 7. Updating the website later
- Content (projects, images, PDFs): use the dashboard only.
- Contact details, categories, text: edit `lib/config.ts`, then run
```
git add .
git commit -m "update contact details"
git push
```
Vercel rebuilds and publishes automatically in about a minute.
- To replace your CV, overwrite `public/cv.pdf` and push the same way.

## Troubleshooting
- Blank projects list: check the two environment variables and that the project's "Publish" box is ticked.
- Upload fails: re-run `schema.sql` and confirm your login email matches the one in `is_admin()`.
