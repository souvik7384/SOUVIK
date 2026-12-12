# Souvik — Personal Portfolio

A responsive futuristic neon-purple portfolio built with **HTML, CSS, JavaScript, and JSON only**. No frameworks or build tools are required.

## 1. Open the project

1. Extract `souvik-portfolio.zip`.
2. Open the `souvik-portfolio` folder in Visual Studio Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.

> Use Live Server rather than opening the HTML file directly. The project loads `data/portfolio.json` with `fetch()`, and browsers generally block local JSON fetches from `file://`.

## 2. Add your profile photo

1. Choose a square or portrait photo of yourself.
2. Copy it into the `images` folder.
3. Rename it to `profile.jpg` (or use another filename).
4. In `index.html`, find `images/profile-placeholder.svg` and replace it with `images/profile.jpg`.

The included SVG is only a placeholder; it is not a real photo of Souvik.

## 3. Personalize your details

Open `data/portfolio.json` and edit:
- `contact.email`
- `contact.socials` URLs
- project titles, descriptions, categories, tags, image paths, and URLs

Add project preview images to `images/` and set their paths in the JSON file. The project grid is generated from this JSON file automatically.

## 4. Change skill levels

Edit the skill names, visible percentages, and `--level` values in the skills section of `index.html`. The percentages currently shown are sample values; replace them with your actual skill levels.

## 5. Main features

- Futuristic neon-purple design
- Responsive desktop, tablet, and mobile layouts
- Animated particle canvas background
- Floating CSS planet illustration
- Scroll reveal animations
- Mobile navigation
- Active navigation state
- Project cards generated from JSON
- Project category filters
- Contact links configured from JSON
- Reduced-motion accessibility support

## 6. Folder structure

```text
souvik-portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── script.js
│   ├── animations.js
│   └── projects.js
├── data/
│   └── portfolio.json
└── images/
    └── profile-placeholder.svg
```

## 7. Before publishing

- Replace the profile placeholder with your own photo.
- Replace example email and social profile URLs.
- Add real project screenshots and live project links.
- Verify your skill percentages and project descriptions.
- Test the website on a phone and desktop.
- Publish the folder using GitHub Pages, Netlify, or another static host.
