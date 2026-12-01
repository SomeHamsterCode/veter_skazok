# Artist portfolio

## Add your paintings
Put photos in `src/assets/paintings/` named `01.jpg` … `40.jpg`.
Edit titles, prices and descriptions in `src/data/paintings.ts`.

## Publish on GitHub Pages
1. Create a GitHub repository and push this project to the `main` branch.
2. In the repository open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` builds and deploys the site automatically.
   The address will be `https://<username>.github.io/<repository>/`.

The site uses `#/` links for navigation, so no extra server configuration is needed
and page refreshes work on any sub-path.
