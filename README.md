# Harsh Desai Personal Website

This repository contains the source for my personal portfolio website, hosted on GitHub Pages at [harshdesai.cv](https://harshdesai.cv). The site highlights my background, projects, technical skills, experience, and contact information.

## Overview

The site is built with [Jekyll](https://jekyllrb.com/), GitHub Pages' native static site generator:

- HTML layouts + [Liquid](https://shopify.github.io/liquid/) templating for page structure
- YAML data files and a Jekyll collection for content
- CSS for styling and responsive layout
- JavaScript for small interactive behaviors (mobile nav, footer year)

## Project Structure

- `_config.yml` — site metadata and collection configuration
- `_layouts/default.html` — shared page shell (header, nav, footer) every page renders into
- `_layouts/post.html` — blog post layout (title, date, tags, content), nested inside `default`
- `_includes/star-chart.html` — the homepage star chart; `_includes/first-sentence.html` prints the first sentence of a description for its notes
- `_data/` — structured content rendered into pages via Liquid loops:
  - `about.yml` — hero tagline and About Me bio
  - `skills.yml` — skills list
  - `experiences.yml` — work/research experience timeline
  - `education.yml` — schools, degrees, honors, and coursework
  - `chart.yml` — which projects and experiences appear as stars on the homepage chart, their positions, and the lines between them
- `_projects/` — one file per project (a Jekyll collection); looped over in `projects.html` (projects is a collection in case of future expansion into each project). Each project's `date` is when it ended, and the page lists projects newest first; a project still in progress sets `ongoing: true` instead and is listed above the rest
- `index.html` — homepage: hero, about, star chart, skills, latest blog post (contact details are in the footer on every page)
- `projects.html`, `experience.html`, `education.html` — one page per section, linked from the nav
- `_posts/` — blog posts, one Markdown file each, named `YYYY-MM-DD-slug.md` and published at `/blog/slug`
- `blog/index.html` — blog index at `/blog/`, listing posts newest first with their first paragraph as an excerpt
- `/feed.xml` — feed of blog posts, generated automatically by the `jekyll-feed` plugin
- `css/styles.css` — site styling and layout
- `css/syntax.css` — code highlighting colors for blog posts, generated with `bundle exec rougify style github.dark > css/syntax.css`
- `js/script.js` — nav functionality, star chart selection, footer year
- `assets/` — images and icons
- `Harsh-Desai-Resume.pdf` — downloadable resume

## Deployment

This site is deployed through GitHub Pages. Any updates pushed to the `main` branch are built with Jekyll and reflected on the live site.

## Contact

If you’d like to connect, you can reach me at:

- Email: <desai.harsh.747@gmail.com>
- GitHub: <https://github.com/Harsh-D20>
- LinkedIn: <https://www.linkedin.com/in/harsh-desai00/>
