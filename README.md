# Interactive CV – Navi Rosca

An interactive online CV built with **React + TypeScript + Tailwind CSS**.

Live site: https://navi-interactivecv.netlify.app/

---

## Features

- **Home** – Name, current role and quick links to NetSuite and Projects.
- **About** – Intro, experience timeline, education, vision, core values and hobbies.
- **Tools & Technologies** – Skills grouped by category.
- **NetSuite** – Certifications plus SuiteScript, customization, templating, tooling, integration and functional skills.
- **Projects** – A featured project card followed by a grid of project cards with screenshots, tags and links.
- **Location** – Interactive map (Leaflet + OpenStreetMap), loaded only when you open the page.
- **Profile sidebar** – Photo, role, experience, certifications, social links and tech stack.
- **Data-driven content** – All CV content lives in `src/data/`, so updating the CV means editing data files, not components.
- **Responsive design** – Works on desktop, tablet and mobile.

---

## Preview
<img width="1920" height="924" alt="Screenshot of the Interactive CV" src="https://github.com/user-attachments/assets/35735db2-ffc8-4a38-ad95-868bf9026335" />

---

## Tech Stack
- **Frontend:** React 19, TypeScript, Tailwind CSS 4, React Router 7, React Icons
- **Map:** Leaflet, React Leaflet
- **Build:** Vite 7
- **Deployment:** Netlify

---

## Project Structure
```
src/
 ├── assets/                      # Images and the logo
 ├── Components/
 │   ├── Navigation/              # Top navigation bar
 │   ├── PageError/               # 404 page
 │   ├── ProfileSideBar/          # Left profile sidebar
 │   ├── Routes/                  # Router (lazy-loaded routes)
 │   └── SkillGrid/               # Skill category cards (Tools & Tech, NetSuite)
 │
 ├── data/                        # All CV content
 │   ├── certifications.ts
 │   ├── experience.ts            # Shared by the sidebar and About
 │   ├── profile.ts               # Name, role, copy, education, links, tech stack
 │   ├── projects.ts
 │   └── skills.ts
 │
 ├── Pages/
 │   ├── About/
 │   ├── Home/
 │   ├── Location/
 │   ├── NetSuite/
 │   ├── Projects/
 │   └── ToolsAndTech/
 │
 ├── App.tsx                      # Layout: sidebar, navigation, page outlet
 ├── index.css                    # Tailwind import, theme colours and fonts
 ├── main.tsx                     # React entry point
 └── vite-env.d.ts                # Vite TypeScript types
```

---

## Getting Started

1. Clone the repo
```
git clone https://github.com/Nines-kyu/Interactive-CV.git
cd Interactive-CV
```
2. Install dependencies
```
npm install
```
3. Run the development server
```
npm run dev
```
The app runs at http://localhost:9999

4. Lint and build for production
```
npm run lint
npm run build
```
