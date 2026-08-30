# Dillibabu K — Portfolio

A responsive personal portfolio for a Mechanical Engineering student (design, manufacturing, automation) with a front-end development track.

## Structure
```
index.html
css/style.css
js/main.js
assets/images/
  profile.png       – hero portrait
  boiler-cad.png     – Project 01 visual (steam boiler CAD set)
  theme-ref.png      – Project 02 visual (login UI mockup)
assets/documents/
  DILLIBABU_K_Resume.pdf – linked from both "Download Resume" buttons
```

## Run locally
Just open `index.html` in a browser, or serve the folder with any static server:
```
npx serve .
```

## Customize
- Swap the remaining `#` placeholder links (LinkedIn, GitHub, live demo/GitHub for Project 02) with real URLs.
- To update the resume, replace `assets/documents/DILLIBABU_K_Resume.pdf` with a new file of the same name, or change the `href` on both "Download Resume" buttons in `index.html`.
- The contact form is front-end only — wire it to a form backend (e.g. Formspree) or your own API to actually send messages.
- Colors, type, and spacing are all defined as CSS custom properties at the top of `css/style.css` under `:root`.
