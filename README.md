# Personal website

Built with [Astro](https://astro.build).

- `npm install`: first-time setup
- `npm run dev`: preview at http://localhost:4321 (drafts included)
- `npm run build`: build the site into `dist/` (drafts left out)

## Write a post

Add a Markdown file to `src/content/blog/`. Its filename becomes the web address.

```md
---
title: My post
description: One line shown in the post list.
date: 2027-01-31
draft: true
---

Post text goes here.
```

Delete the `draft` line to publish. Once GitHub Pages is set up, pushing to `main` updates the site.

## Edit the rest

- Site name and description: `src/lib/site.ts`
- Pages: `src/pages/`
- Colours and type: `src/styles/global.css`
