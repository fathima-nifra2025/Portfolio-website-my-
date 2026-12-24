# M.T.F NIFRA — Personal Developer Portfolio

A modern, responsive personal portfolio built with **React**, **Vite**, **Framer Motion**, **Lucide React**, and **modern CSS** for **M.T.F NIFRA** (Final-Year BAIT Undergraduate | Aspiring Software Engineer).

## Highlights & Sections

- **Hero Section:** Profile photograph, introduction, **Download CV** button ([`public/MTF_Nifra_CV.pdf`](./public/MTF_Nifra_CV.pdf)), and Email / GitHub / LinkedIn links.
- **About Me:** Academic journey in the **Bachelor of Applied Information Technology (BAIT)** at **ICST University Park** (affiliated with **SLTC Research University**).
- **What I Do:** Full-Stack Web Development, Mobile App Development, Database Management, UI/UX Design, Software Development, and Data Analytics & AI (*Learning and developing skills*).
- **Projects:** Category-filtered showcase for:
  - Nipool Fashion Store – Flutter & Firebase
  - KC Store Dress Shop POS
  - Course Registration Management System
  - Student Attendance Management System
  - Hospital Management System
  - Online Food Ordering System
  - Mental Health Awareness Quiz Application
- **Skills & Technologies:** Honest proficiency indicators for HTML, CSS, JavaScript, PHP, MySQL, Python, Java, Flutter, Dart, Firebase, React, Git, and GitHub.
- **Education:** BAIT (ICST University Park / SLTC Research University) and Diploma in English & IT (Vidura English & IT Academy).
- **Awards & Certifications:** Ready to display verified certificates and images added to `src/assets/certificates/` without any fabricated claims.
- **Articles & Learning:** Study notes and learning reflections.
- **Contact Me:** Interactive validated form (**First Name**, **Last Name**, **Email**, **Message**, **Submit**) and direct social links.

## Customizing Your Details

Open [`src/data/portfolioData.js`](./src/data/portfolioData.js) to update:

1. **Email, GitHub, and LinkedIn:** Set `profile.email`, `profile.githubUrl`, and `profile.linkedinUrl`.
2. **Project Links:** Add your real `githubUrl` and `liveUrl` strings on any entry in `projects`.
3. **Certificates & Awards:** Place verified certificate images inside `src/assets/certificates/`, import them in `src/data/portfolioData.js`, and add objects to the `certificates` array.
4. **Personal CV PDF:** Replace [`public/MTF_Nifra_CV.pdf`](./public/MTF_Nifra_CV.pdf) with your full personal CV PDF file at any time (keep the same filename or update `profile.cvUrl` / `profile.cvFileName`).

## Local Development & Contact Email Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local `.env` file (copied from `.env.example`, never committed to Git) and add your Google **App Password** for `mtfnifra@gmail.com`:

```env
GMAIL_USER=mtfnifra@gmail.com
GMAIL_APP_PASSWORD=your_16_character_google_app_password
CONTACT_RECIPIENT_EMAIL=mtfnifra@gmail.com
```

> **How to get a Gmail App Password:** Enable **2-Step Verification** in your Google Account (`myaccount.google.com/security`), open **App passwords**, generate a new app password for **Mail**, and paste the 16-character code into `GMAIL_APP_PASSWORD`.

3. Run local development server (includes local `/api/contact` email middleware):

```bash
npm run dev
```

4. Build & preview production bundle:

```bash
npm run build
npm run preview
```

## Deploying to GitHub & Vercel

1. Push this project to a GitHub repository:

```bash
git init
git add .
git commit -m "feat: personal developer portfolio for M.T.F NIFRA"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

2. Sign in to [vercel.com](https://vercel.com) with GitHub and import the repository.
3. In Vercel **Project Settings -> Environment Variables**, add:
   - `GMAIL_USER` = `mtfnifra@gmail.com`
   - `GMAIL_APP_PASSWORD` = `<your 16-character Google App Password>`
   - `CONTACT_RECIPIENT_EMAIL` = `mtfnifra@gmail.com`
4. Vercel automatically detects **Vite** via [`vercel.json`](./vercel.json) (`npm run build` -> `dist`) and deploys `/api/contact` as a Serverless Function alongside your public `.vercel.app` site.
