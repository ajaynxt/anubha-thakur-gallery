# Anubha Thakur — Portfolio Gallery

Standalone gallery for **Anubha Thakur Makeup Artist**.

## Structure

- `index.html` — standalone gallery entry page.
- `gallery.html` — compatibility URL that redirects to the gallery entry page.
- `assets/portfolio/` — original portfolio photographs and framed artwork.
- `assets/anubha-at-monogram.svg` — AT monogram.
- `assets/site-navigation.*` and `assets/scroll-flow.*` — shared navigation and motion support.

## Main website

The main website remains in [ajaynxt/anubha-thakur-makeup-studio](https://github.com/ajaynxt/anubha-thakur-makeup-studio). This repository is kept separate so gallery updates do not overwrite the main website.

Navigation links return to the main website at [anubhathakur.in](https://anubhathakur.in/), except the Portfolio link, which stays on this gallery.

## Deployment

GitHub Actions deploys this static site to GitHub Pages on pushes to `main`. The deployed site is intended to be available at:

`https://ajaynxt.github.io/anubha-thakur-gallery/`

## Editing

Edit `index.html` for gallery layout, captions, image order, and viewer behavior. Add or replace original image files under `assets/portfolio/`, then update the corresponding image paths in `index.html`. Keep file names and paths exact (case-sensitive).
