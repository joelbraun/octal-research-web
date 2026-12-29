# Octal Research website

A Jekyll site. Needs Ruby 3.2 or later (Amplify builds with its preinstalled 3.2.2).

    bundle install
    bundle exec jekyll serve

Then open http://localhost:4000.

## Before launch

- Set `url` in `_config.yml`, and `email` if you want it in the footer.
- Replace the bracketed text in `about.md`.
- Keep or replace the two starter notes in `_posts/`.

## Deploying on AWS Amplify

1. Push `main` to GitHub.
2. In the Amplify console, create an app from this repository and branch.
   It picks up `amplify.yml`, and every later push to `main` deploys.
3. Under Hosting > Rewrites and redirects, add source `/<*>`, target
   `/404.html`, type `404 (Not Found)`, so missing pages use the site's own 404.
4. Set `url` in `_config.yml` to the Amplify address or your domain, and push.

## Adding a note

Create `_posts/YYYY-MM-DD-title.md`:

    ---
    title: Your title
    description: One sentence for the notes list and search results.
    ---

Notes are numbered automatically, oldest first, in octal: the eighth is note 10.
Backdating a note renumbers the ones after it.
