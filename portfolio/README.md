# Aishwarya Nuni, portfolio

React, Vite, TypeScript, Tailwind CSS, GSAP ScrollTrigger and Three.js.

## Run it

You need Node 22 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks, builds and prerenders into dist/
npm run preview   # serves the finished build at http://localhost:4173
```

## Edit it

All text, dates, links and skill connections are in `src/content.ts`.

**Change your photo.** `public/headshot.webp` is the cut-out in the About section (transparent background, 800 x 1000 px). `public/photo.jpg` is the square picture in the polaroid. Replace either file, or change its name under `portrait` in `src/content.ts`.

**Add a link.** Put it in the `links` list of a project, research entry or "Also building" item. The button appears when the link exists.

```ts
links: [{ label: 'Code on GitHub', href: 'https://github.com/nuniaishwaryachowdary17/your-repo' }],
```

**Replace the resume.** Overwrite `public/Aishwarya-Nuni-Resume.pdf`. Check that the new file has no phone number.

**Change the pictures.** Project photos are listed in `src/photos.ts`. They load from Unsplash, so you need to be online to see them. To use your own, put a file in `public/photos` and write its name in that list. The old drawings (`Art.tsx`) and demos (`src/demos`) are still in the folder but aren't on the page.

**Link to one project.** Add its id to the address: `/#sewage`, `/#federated`, `/#citrus`, `/#waste`, `/#streaming` or `/#hate-speech`.

## Deploy to Vercel

### From GitHub (each push redeploys the site)

1. Create an empty repository on GitHub, then run this in the project folder:

   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/nuniaishwaryachowdary17/portfolio.git
   git push -u origin main
   ```

2. In Vercel, choose **Add New > Project** and import the repository.
3. Keep the detected settings. `vercel.json` already sets the build command and output folder.
4. Press **Deploy**.

### From your computer

```bash
npx vercel          # test deployment
npx vercel --prod   # live site
```

### Your own domain

Add it under **Settings > Domains** in Vercel. Then add an environment variable named `SITE_URL` with the full address, such as `https://yourdomain.com`, and redeploy. Social previews, the canonical link and the sitemap use it. Without it they use the project's vercel.app address.

After the first deployment, paste the address into the LinkedIn Post Inspector to check the preview image.

## Motion

Visitors whose system asks for reduced motion get a still version, and Three.js never loads for them. Everyone else can turn motion off in the footer. Computers without a graphics chip get a flat drawing of the globe. The globe's colors are in `src/lib/globe-colors.ts`. The research list (`Research.tsx`) is kept in the folder but isn't on the page. To bring it back, import it in `src/App.tsx` and place it inside `<main>`.

The project motion (photos rising, the laptop opening, numbers counting up) is in `src/lib/reveal.ts`. The opening is `.rise` and `.write` in `src/index.css`.

There is one hidden message. Type `ash` anywhere on the page, or tap the name in the footer five times on a phone.

## Credits

Fonts: Montserrat and Pinyon Script, both under the SIL Open Font License. Globe outline: Natural Earth, public domain.
