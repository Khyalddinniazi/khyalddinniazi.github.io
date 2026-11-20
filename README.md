# Terminal Portfolio

A one-page, no-scroll portfolio: a profile card styled like a terminal, with a terminal window that pops up for each section. Plain HTML/CSS/JS, so there is no build step.

## Edit your content
All of the content lives in **`js/data.js`**: name, bio, the neofetch info lines, socials, projects (description, stack, GitHub link), resume, certificates (name and view link, e.g. from Credly) and education. Edit that file and reload the page.

- **Bio:** keep it to 2–3 sentences (about 200 characters) so it fits on phones. If it's longer it gets cut off, and tapping it opens the full text.
- **Credly links:** open your badge, click Share, and copy the public link into `link`.

- **Photo:** put your image in `assets/` (for example `assets/me.jpg`) and set `avatar: "assets/me.jpg"`.
- **Resume:** replace `assets/resume.pdf` with your real resume, keeping the same name.
- **Hide a social link:** set it to `""`.
- **Colors:** change the variables at the top of `css/style.css`. The `:root` block is dark mode and `[data-theme="light"]` is light mode.

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```
Opening `index.html` by double-clicking it also works.

## Commands
`help`, `ls`, `projects`, `resume`, `certs`, `education`, `contact`, `whoami`, `theme`, `clear`, `exit`. Linux-style forms work too: `cd projects`, `cat contact.sh`, `./contact.sh`, `ls certs/`. And try `sudo`.
- ↑/↓ steps through command history.
- Tab autocompletes a command.
- Esc closes the window.
- Start typing anywhere and it goes to the prompt.
- Deep links like `yoursite.com/#projects` open a section directly.

## Deploy (free)
- **GitHub Pages:** push this folder to a repo, then go to Settings → Pages and choose Deploy from branch → `main` / root.
- **Netlify:** drag and drop the folder at app.netlify.com/drop.
