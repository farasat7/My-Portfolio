# Farasat Shahkaar - Cinematic Developer Portfolio

An original, responsive portfolio built with React, Vite, Framer Motion, CSS animations and Lucide icons. The visual direction uses a custom WebGL fluid-ink background, delayed cursor-following trails, floating interface elements, orbital graphics and scroll reveals. It is inspired by a cinematic portfolio style, but its identity, layout, copy and visuals are original.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the folder in VS Code.
3. Open the terminal in VS Code and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Deploy on Vercel

1. Push this project to a new GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Select **Vite** as the framework preset.
4. Use the default build command `npm run build` and output directory `dist`.
5. Deploy.

## Personalisation notes

- Farasat's supplied photograph is included at `public/farasat-profile.webp` and used in the hero section.
- The portfolio includes the email, city, LinkedIn and GitHub profile provided by Farasat. No phone number is displayed.
- The Voltix live website link is included.
- The S S Diagnostic Centre and Emotion-Aware AI Chatbot source links currently open the GitHub profile because individual repository URLs were not provided. Replace them with direct repository URLs when available.
- CGPA, certifications and resume download are omitted because those details/files were not provided.
- Skills are displayed with standard spellings: NumPy and Pandas.
- The cursor-reactive fluid background is rendered in a lightweight WebGL shader. It uses a deliberately delayed follower and sampled cursor trail to create an ink-in-water wake in the portfolio palette (lavender, blue, teal and muted lime). It is disabled on touch devices and when reduced motion is requested.
- No stock video or copied assets are used.

## Contact

- Email: farasat7867@gmail.com
- Location: Noida, Uttar Pradesh
- LinkedIn: https://www.linkedin.com/in/farasat-shahkaar
- GitHub: https://github.com/farasat7
