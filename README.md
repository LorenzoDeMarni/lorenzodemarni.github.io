# lorenzodemarni.github.io

Personal site, served by GitHub Pages straight from this repo. Plain HTML and one stylesheet; no build step.

## Layout

- `index.html` — home page: intro, work, project cards, skills, contact.
- `<project>/<project>.html` — one short page per project, with its images and videos in the same folder.
- Work roles live only on the home page (Work section, with a "More details" dropdown each). Their images sit in
  `mission_control/`, `cv_lead/`, `avionics/` and `sailboat/`; the old role pages there just redirect to `index.html#work`.
- `assets/site.css` — all styles. Mobile first; wider layouts start at 640px and 960px.
- `assets/detect.js` — the live "object detection" overlay on the intro's Mars rover image. If you change that image,
  update the box coordinates in `OBJECTS` (left, top, right, bottom as fractions of the image) and `ASPECT`.
- `_old_media/` — every photo and video from the site's git history, for picking new ones. Git-ignored; open
  `_old_media/index.html` to browse. Never commit it.

## Editing

- **Add a project:** copy an existing project folder's HTML, swap the text and media, then add a card to the `cards` list in `index.html`. Update the previous/next links at the bottom of the neighbouring pages.
- **Placeholders:** anything with `class="todo"` shows up highlighted in yellow. Replace the text and remove the class before publishing.
- **Images:** WebP, at most 1600px wide (720px for `-thumb` card images).
- **Videos:** H.264 `.mp4`, no audio, with `+faststart`, plus a `-poster.webp` still. Example:
  `ffmpeg -i in.mov -an -vf "scale='min(1280,iw)':-2,fps=30" -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart out.mp4`
- Don't put media in Git LFS. GitHub Pages serves the LFS pointer file instead of the actual video.
