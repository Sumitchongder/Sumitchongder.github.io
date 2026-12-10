# Sumit Tapas Chongder: Portfolio

Personal site for Sumit Tapas Chongder, quantum engineer and M.Tech Quantum Technologies candidate at IIT Jodhpur.

Live at https://sumitchongder.github.io/

## Structure

- `index.html`: all content (one page)
- `style.css`: light theme, Newsreader + Instrument Sans from Google Fonts
- `script.js`: mobile menu, section highlighting, project filters, copy-email button, hero circuit animation
- `assets/`: photo, logos (resized for fast loading) and CV PDF

No build step. Push to `main` and GitHub Pages serves it.

## Editing tips

- **Add a publication:** copy one `<li class="pub">` block in the Research section.
- **Add a project:** copy one `<li class="proj">` block. Set `data-cat` to one or more of `qec`, `sec`, `qml`, `alg`, then update the count on the matching filter chip.
- **Add a certification, award or role:** add one `<li>` in the matching list in the Recognition section. Lists grow to fit; nothing is cut off or scrolls.
- **Update your CV:** replace `assets/Sumit_Tapas_Chongder_CV.pdf`, keeping the same file name.
