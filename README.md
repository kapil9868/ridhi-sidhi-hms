# Ridhi Sidhi HMS – Hospital Management System website

A multi-page marketing site (Home, Products, Pricing, Blog, About, Why Choose Us, Contact)
built with plain HTML, compiled Tailwind CSS and vanilla JavaScript.

## Folder structure

```
ridhi-sidhi-hms/
├── index.html                  All page markup (pages are <div data-page="...">)
├── css/
│   ├── tailwind.css            Compiled Tailwind (generated, do not edit by hand)
│   └── styles.css              Custom CSS: animations, mobile drawer, dropdowns, WhatsApp button
├── js/
│   ├── data.js                 Content: modules, products, roles, FAQ, blog posts, slider
│   └── app.js                  Logic: router, menu, tabs, charts, slider, blog, office details
├── assets/logo.jpg             Company logo (also the browser icon)
├── src/input.css               Tailwind entry file
├── tailwind.config.js          Brand colours, font and the files Tailwind scans
├── package.json                Build scripts
├── scripts/build.js            Copies the site into dist/ for deployment
├── .github/workflows/deploy.yml  Automatic deploy to GitHub Pages
└── .vscode/extensions.json     Recommended VS Code extensions
```

## Run locally

1. Open this folder in VS Code and install the recommended extensions.
2. Right-click `index.html` and choose **Open with Live Server**.

`css/tailwind.css` is already built, so this works without installing anything.

## Changing styles (Tailwind classes)

If you add or change Tailwind classes in `index.html` or `js/*.js`, rebuild the CSS:

```
npm install        # first time only
npm run watch:css  # rebuilds automatically while you edit
npm run build:css  # one-off minified build
```

Commit the updated `css/tailwind.css` with your changes.

## Deploy to GitHub Pages (automatic)

1. Create a new GitHub repository and push this whole folder to the `main` branch.
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` now builds Tailwind and publishes the site. Watch progress in the **Actions** tab.
5. Your site appears at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

You can also run the workflow manually from the Actions tab (**Run workflow**).
If you prefer not to use Actions, set **Source** to **Deploy from a branch** (main, root); this works because `css/tailwind.css` is committed.

## Pages and links

Navigation uses URL hashes such as `#pricing`, `#blog` and `#contact`.
Product deep links: `#products-hospital`, `#products-clinic`, `#products-lab`, `#products-pharmacy`.
Blog articles: `#blog-<slug>` (slugs are in `js/data.js`).

## What to edit

| To change                                        | Where                                                                               |
| ------------------------------------------------ | ----------------------------------------------------------------------------------- |
| Colours, font                                    | `tailwind.config.js` and the `:root` variables in `css/styles.css`                  |
| Modules, products, FAQ, roles, analytics numbers | `js/data.js`                                                                        |
| Blog articles                                    | `POSTS` array in `js/data.js`                                                       |
| Facility slider text                             | `FAC` array in `js/data.js`                                                         |
| Menu items and dropdowns                         | `MENU` array in `js/app.js`                                                         |
| Office address and working hours                 | `OFFICE` object in `js/app.js`                                                      |
| Prices                                           | the three pricing cards in `index.html` (search for `data-m=`)                      |
| Phone, email, WhatsApp, social links             | search `index.html` for `9782999690`, `info@ridhisidhisoftware.com`, `facebook.com` |

## Replace before launch

- Email `info@ridhisidhisoftware.com` is a placeholder.
- Social links point to each platform's home page.
- Office address and hours are empty (`OFFICE` in `js/app.js`).
- WhatsApp uses +91 9782999690.
- Prices, dashboard numbers and blog articles are sample content.

## Custom domain

In **Settings → Pages → Custom domain**, enter your domain, add the DNS records GitHub shows at your domain provider, then tick **Enforce HTTPS**.
