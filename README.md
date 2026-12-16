# Beyond Portfolio Template

A responsive developer portfolio with six themes, three layouts and a visual editor. Edit one file or use the studio to generate it. No build tools, external fonts or API keys.

[**Customize a portfolio**](https://purnendu2318.github.io/Beyond-Portfolio-Template/editor.html) · [Live site](https://purnendu2318.github.io/Beyond-Portfolio-Template/) · [Use this template](https://github.com/purnendu2318/Beyond-Portfolio-Template/generate) · [MIT](LICENSE) · [Contribute](CONTRIBUTING.md)

[![Portfolio preview showing Classic, Journal and Gallery](docs/preview.svg)](https://purnendu2318.github.io/Beyond-Portfolio-Template/editor.html)

Open the editor, change the name and try Gallery. Your first project becomes the feature. Choose **Download profile.js** and replace the file in your own copy. Closing the tab discards unsaved edits. The sample profile is fictional.

## Make it yours

1. Use the template button above to create your own repository. If you are already in your copy, skip this step.
2. Edit [profile.js](profile.js). Replace the sample name, role, location, introduction, email and project list. Your email is public. Leave a project URL empty to hide its link, or use an absolute HTTPS URL.
3. Preview with `python -m http.server 8000` at http://localhost:8000. Opening the HTML directly may block ES modules.
4. In your copy, open Settings → Pages, choose Deploy from a branch, then main and / (root). Save once. Every subsequent push to that branch publishes automatically. For a public demo, use a public repository.
5. Check the deployed page on a phone and desktop. Open project notes, verify each link, switch a theme and reload.

## Project example

```js
{
  title: 'Reading log',
  stack: 'Java / SQLite',
  summary: 'Track books and reading sessions.',
  detail: 'The weekly view groups sessions by title.',
  url: ''
}
```

Copy an object into the projects array, separated by commas. The monogram comes from your name. To change the visual treatment, edit style.css. For search previews that do not run JavaScript, set the static title and description in index.html as well.

## How it works

[SixWorlds.js](https://github.com/purnendu2318/SixWorlds.js) is included locally. Native buttons change CSS variables and layout rules. Each path gets its own preference key. Browser storage is optional.

## Visual editor

Open [Beyond Studio](https://purnendu2318.github.io/Beyond-Portfolio-Template/editor.html) over HTTP. Choose Classic, Journal or Gallery (the first project is featured), edit the sample content and check the phone preview. The Theme field sets the starting theme for new visitors. Returning visitors keep their own choice. Edits stay in the tab until you download profile.js. Replace the file in your copy and commit it before deploying. The editor never writes to GitHub.

[Deploy with Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpurnendu2318%2FBeyond-Portfolio-Template) · [Deploy with Netlify](https://app.netlify.com/start/deploy?repository=https://github.com/purnendu2318/Beyond-Portfolio-Template)

These shortcuts start from the upstream default branch. To deploy your edits, import your own repository instead. Use the repository root as the static output with no build command.

## Browser checks

Run `npm test` with Node 22 or newer. GitHub Actions runs the browser checks in Chrome at 320 and 1200 pixels. These checks skip locally if the google-chrome command is missing. See the [contribution guide](CONTRIBUTING.md) for manual checks and [release notes](CHANGELOG.md) for changes.
