# Arsalan Mustafa Malik · Developer portfolio

**[View my live portfolio → arsalan-mustafa-malik.vercel.app](https://arsalan-mustafa-malik.vercel.app/)**

[Projects](https://arsalan-mustafa-malik.vercel.app/projects.html) · [Skills](https://arsalan-mustafa-malik.vercel.app/skills.html) · [Contact](https://arsalan-mustafa-malik.vercel.app/contact.html)

I built this multi-page portfolio with HTML, CSS and JavaScript to show how my AI projects work. Each case study walks through a problem, the implementation and the results.

[![Arsalan Mustafa Malik portfolio preview](preview.png)](https://arsalan-mustafa-malik.vercel.app/)

## Project case studies

| Project | What you'll find | Code |
| --- | --- | --- |
| [ResolveX AI](https://arsalan-mustafa-malik.vercel.app/resolvex.html) | How LangGraph agents investigate simulated DevOps incidents and route risky fixes to a human reviewer | [Python repository](https://github.com/malik123arsalan/resolvex-ai) |
| [Smart Crop Health](https://arsalan-mustafa-malik.vercel.app/crop-health.html) | How a MobileNetV2 classifier distinguishes healthy potato leaves from early and late blight | [Flask repository](https://github.com/malik123arsalan/Smart-Crop-Health-and-Disease-Recommendation) |

## Website

The site uses responsive layouts, a light and dark theme, and dedicated pages for my background, skills and projects. It runs as a static website on Vercel.


## Run locally

Clone the repository and start a static server with Python 3.

```sh
git clone https://github.com/malik123arsalan/arsalan-mustafa-malik.git
cd arsalan-mustafa-malik
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8000/). On Windows, use `py` if `python` is unavailable. No dependencies or build step are required.

## Source guide

- `index.html`, `about.html` and `skills.html` introduce my background and technical skills.
- `projects.html` links to the two case studies in `resolvex.html` and `crop-health.html`.
- `site.css` handles layout and typography. `theme.js` applies the saved theme before rendering, and `site.js` handles navigation, theme switching and interactive illustrations.
- `contact.html` points to the live contact page. To enable the local email composer, change the link inside `.mail-row` to a public `mailto:` address. The CV is linked from the live site.

Images and fonts sit alongside the pages. The font licenses are included for [Manrope](manrope-license.txt) and [IBM Plex](plex-license.txt).
