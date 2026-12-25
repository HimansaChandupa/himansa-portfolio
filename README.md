# Developer portfolio — Phase 01

A starter React + Vite + Tailwind CSS portfolio built from the reviewed project files. The original project archive is unchanged; no project source, database credentials, or uploaded personal assets have been copied into the starter.

## 1. Run locally on Windows

1. Extract this ZIP. Open the **portfolio-phase-01** folder in VS Code.
2. Open Terminal > New Terminal. If PowerShell blocks npm, use the Command Prompt terminal profile or replace `npm` with `npm.cmd`.
3. Install packages: `npm install`
4. Start the development server: `npm run dev`
5. Open the Local URL printed in the terminal (normally http://localhost:5173).
6. Stop the server with Ctrl+C.

Use an up-to-date Node.js LTS version and npm. This starter uses Tailwind CSS 4's Vite integration, so you do not have to run `tailwindcss init`.

For production, run `npm run build`. Run `npm run preview` to preview the compiled website locally.

## 2. Learn the project structure

- `src/main.jsx`: React entry point.
- `src/App.jsx`: Assembles the page.
- `src/index.css`: Tailwind import, color theme, shared styling.
- `src/components/Navbar.jsx`: Desktop and responsive mobile navigation.
- `src/components/Hero.jsx`: Home introduction.
- `src/components/Skills.jsx`: Renders the skills from a data array.
- `src/components/Projects.jsx`: Renders featured and additional project cards.
- `src/data/profile.js`: Your name, introduction, social links, and skills.
- `src/data/projects.js`: A curated collection of verified project descriptions, stacks, and feature highlights. Internal notes describe limits and are not displayed publicly.

## 3. Your first coding exercise

Open `src/data/profile.js`. Change 'Your Name' to your preferred professional name and customize the introduction. Save and watch Vite hot-reload the website. Add your own profile photo in a new `public` folder if you like. Set the photo property to its path, such as '/profile.jpg'.

Study the map() call in Skills.jsx and Projects.jsx: this is how the UI is generated from reusable data rather than hard-coded repeated markup.

## 4. Project selection

Featured projects:
- CampusHub (PHP/MySQL web development)
- Car Booking System (Java Swing/JDBC desktop app)
- SkillHub Training Portal (Java web applications and role-based workflows)
- DemoBlaze Test Automation (Java/Selenium/TestNG)

Additional projects: BookVerse, Snake Game and Python GUI Calculator. BookVerse and SkillHub use in-memory collections in the reviewed code. Invoice generation in the Car Booking System is not presented as complete. The Selenium test source was inspected, not executed.

## 5. Next phases

- Personalize the Home and add a complete About section.
- Add authentic project screenshots, accurate GitHub repository links, and more detailed project case studies.
- Add education, certifications, contact and CV download.
- Improve accessibility, mobile styling, SEO and deploy to a static hosting service.

Before publishing, verify all links, remove secrets from the original project repositories, and confirm which work was individual vs. team-based.
