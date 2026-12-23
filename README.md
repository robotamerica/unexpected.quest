# unexpected.quest

unexpectED: education by design. Educational consulting by Kevin M. Rowe, with a free guide to teaching yourself something.

Plain HTML, CSS and a little JavaScript. No build step, no analytics, nothing to install.

- `index.html`: the main page. Services, how it works, about, reading and the letter.
- `letter.js`: turns the form into an email.
- `guide/index.html`: the guide. Each page is a `<section class="page" id="p4">`.
- `guide/guide.js`: turning pages, the map and the printable plan.
- `img/`: the chair from the old site, and schoolbook drawings by Pearson Scott Foresman, which are in the public domain (from Wikimedia Commons).
- `style.css`: colours are at the top (Sanzo Wada, combination 341).
- `redefining-problematic-unschooling/`, `what-are-the-origins-of-unexpected/`: essays, at their old addresses.
- `about/`, `inspirations/`, `blog/`: send old links to the right place.
- `feed.xml`: add an `<item>` when you add an essay.

To send a choice in the guide somewhere else, change both the `href="#p4"` and the words "turn to page 4".

Look at it locally: `python3 -m http.server`, then open http://localhost:8000
