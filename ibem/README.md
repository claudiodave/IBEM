# Internet Book of Emergency Medicine (IBEM)

An open-source Docusaurus website scaffold for a clinician-led emergency medicine reference.

## 1. What you need

- A GitHub account
- Node.js 20 or later
- Git
- A terminal (Terminal on macOS/Linux, PowerShell on Windows)

## 2. Configure the project

Search the project for `YOUR_GITHUB_USERNAME` and replace it with your GitHub username in:
- `docusaurus.config.js`
- `README.md` (if you add your repository link)

The default GitHub Pages address will be:
`https://YOUR_GITHUB_USERNAME.github.io/ibem/`

If you choose a different repository name, update `projectName` and `baseUrl` in `docusaurus.config.js`.

## 3. Run it locally

Unzip the project, open a terminal in the `ibem` folder, then run:

```bash
npm install
npm start
```

Open the local address printed in the terminal (normally http://localhost:3000/ibem/).

To test a production build:

```bash
npm run build
```

## 4. Publish for free with GitHub Pages

1. Create a new public GitHub repository named `ibem`.
2. In this folder, initialise Git and push the files:

```bash
git init
git add .
git commit -m "Initial IBEM website"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/ibem.git
git push -u origin main
```

3. In the GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open the **Actions** tab and allow the deployment workflow to run.
6. When it succeeds, visit `https://YOUR_GITHUB_USERNAME.github.io/ibem/`.

GitHub may take a few minutes to publish the first deployment.

## 5. Add and edit articles

Clinical articles are Markdown files inside `docs/`. For example:
- `docs/cardiovascular/chest-pain.md`
- `docs/infection/sepsis.md`

Use this front matter at the top of each new file:

```yaml
---
title: Article title
description: One-sentence summary
---
```

Add the new file to `sidebars.js` to make it appear in the navigation.

## 6. Clinical publication workflow (recommended)

Do not publish an AI-generated clinical draft directly as clinical guidance.

For every article:
1. Assign a named clinician author.
2. Draft against current primary sources and guidelines.
3. Verify every reference, recommendation, threshold and dose against the source.
4. Obtain independent review by an appropriately experienced clinician.
5. Record jurisdiction, publication date and review date.
6. Publish with a visible status and correction route.
7. Schedule review and update when guidelines change.

The included clinical pages are starter outlines only. They are not validated treatment protocols.

## 7. Recommended next development steps

- Add named authors, reviewers and article status metadata.
- Add a contribution guide and pull-request template.
- Add automated link checking and spelling checks.
- Add a dedicated feedback/correction form.
- Add image permissions and attribution tracking.
- Add a formal review calendar.
- Consider a custom domain only when the project is ready.

## Licence

This starter scaffold is provided under the MIT License for the website code. Clinical content should have a clearly stated, separately reviewed content licence before public release. Do not assume third-party figures, tables or text are reusable.
