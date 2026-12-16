# Beyond Portfolio Template

![Beyond · Portfolio template  /  Vanilla JS](docs/cover.svg)

[**Use this template →**](https://github.com/purnendu2318/Beyond-Portfolio-Template/generate) · [Live demo](https://purnendu2318.github.io/Beyond-Portfolio-Template/) · [MIT](LICENSE)

A responsive personal site with six themes, project notes and a contact link. The demo uses a fictional developer. No résumé, third-party fonts, analytics, build tools or external API keys.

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

## Contributing

Run `npm test` with Node 22 or newer. The tests check project data and theme behaviour. A good first contribution is a test for long names at 320px. Please include reproduction steps and remove personal information from screenshots. Keep the MIT notice in copies.

## Visual editor

Open [Beyond Studio](editor.html) over HTTP. Choose Classic, Journal or Gallery (the first project is featured), edit the sample content and check the phone preview. The Theme field sets the starting theme for new visitors. Returning visitors keep their own choice. Edits stay in the tab until you download profile.js. Replace the file in your copy and commit it before deploying. The editor never writes to GitHub.

[Deploy with Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpurnendu2318%2FBeyond-Portfolio-Template) · [Deploy with Netlify](https://app.netlify.com/start/deploy?repository=https://github.com/purnendu2318/Beyond-Portfolio-Template)

These shortcuts start from the upstream default branch. To deploy your edits, import your own repository instead. Use the repository root as the static output with no build command.
