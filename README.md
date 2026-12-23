# unexpected.quest

unexpectED: education by design. Educational consulting, told as a book where you pick the page.

Plain HTML, CSS and a little JavaScript. No build step, no analytics, nothing to install.

- `index.html`: the whole book. Each page is a `<section class="page" id="p8">`. Edit the words there.
- `style.css`: colours are at the top (Sanzo Wada, combination 341).
- `book.js`: the path you've taken, turning to a page, the printable plan and the letter.
- `redefining-problematic-unschooling/`, `what-are-the-origins-of-unexpected/`: essays, at their old addresses.
- `about/`, `inspirations/`, `blog/`: send old links to the right page.
- `feed.xml`: add an `<item>` when you add an essay.

To send a choice somewhere else, change both the `href="#p8"` and the words "turn to page 8".

Look at it locally: `python3 -m http.server`, then open http://localhost:8000
