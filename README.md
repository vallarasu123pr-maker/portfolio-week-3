# VALLARASU S — SkillMe Week 3 Portfolio

## Important: this is an upgrade of the uploaded Week 2 portfolio

The Week 2 portfolio was reviewed and retained as the base. This Week 3 version keeps the original visual identity, content, profile photo, project cards, category filters, mobile navigation, contact details and responsive layout. It does not replace the portfolio with a new design.

## Week 2 features retained
- Original warm cream background and orange accent colour.
- Original Home, About, Technical Skills, Projects and Contact sections.
- Original profile image at `images/profile.jpg`.
- Original three project entries and their descriptions/categories.
- Original project filters: All, Web Development, Machine Learning, IoT & AI.
- Original mobile navigation interactions.
- Original email, GitHub and LinkedIn contact details.

## Week 3 features added
1. **GitHub REST API:** fetches up to six latest public repositories for `vallarasu123pr-maker`.
2. **Loading and error handling:** loading indicator, successful response message, empty state, clear error message and Try Again button.
3. **Dark / Light Mode:** theme toggle in the existing header.
4. **LocalStorage:** remembers the selected theme after refresh/reopening. First-time visitors see the original Week 2 light theme.

## Files
- `index.html` — original page plus Week 3 theme button and GitHub repositories section.
- `style.css` — original Week 2 styles plus dark theme and GitHub API card styles.
- `script.js` — original Week 2 project data, filters and mobile menu plus Week 3 features.
- `images/profile.jpg` — original profile image.

## Run
1. Extract the ZIP.
2. Open the extracted folder in VS Code.
3. Open `index.html` using Live Server (recommended) or a browser.
4. Keep internet access enabled for the GitHub REST API request.

## GitHub account setting
The API username is configured in `script.js`:
```js
const githubUsername = 'vallarasu123pr-maker';
```
Change it only if the GitHub account username is different. Only public repositories are displayed. No GitHub token is required for this public endpoint.

## Demonstrate Week 3
- Show the GitHub repositories loading and then displaying.
- Turn on Dark Mode and refresh; the dark theme should remain.
- Turn back on Light Mode and refresh; the original Week 2 colours should remain.
- For an error demonstration, temporarily change the username to a nonexistent account, refresh, and show the error and Try Again button. Restore the correct username afterwards.
