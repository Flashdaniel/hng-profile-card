# Profile Card

A minimal, responsive profile card built with plain HTML, CSS and JavaScript. This project demonstrates a clean, accessible component that displays a user avatar, name, live time, short bio, hobbies, dislikes and social links.

## Demo

Open `index.html` in a browser. The page is static and requires no build tools or server.

## Features

- Responsive layout with a mobile-first design.
- Accessible semantic HTML (article, header, figure, nav, sections).
- Live clock that updates the visible time and the `datetime` attribute.
- Simple, dependency-free implementation (no frameworks).

## Tech stack

- HTML5
- CSS3 (responsive media queries)
- JavaScript (ES6)

## Getting started

### Prerequisites

Any modern web browser (Chrome, Firefox, Edge, Safari).

### Running locally

1. Clone or download the repository.
2. Open `index.html` in your browser (double-click or right-click -> Open with).

There is no server or build step required.

## Project structure

```
index.html
README.MD
assets/
	css/
		reset.css        # CSS reset
		style.css        # Project styles
	images/            # Avatar, background and social icons
	js/
		index.js         # Live time updater
```

## Important files

- `index.html` — Main markup for the profile card.
- `assets/css/style.css` — Styling and responsive layout.
- `assets/js/index.js` — Updates the time every 50ms and writes ISO datetime to the `time` element.

## Accessibility notes

- Semantic elements (article, header, figure, nav, sections) help screen readers.
- Social links include `target="_blank"` with `rel="noopener noreferrer"` for security.
- The `time` element uses `datetime` for machine-readable timestamps.

## Customization

- Replace `assets/images/Daniel-hng.jpg` with your avatar and update the `alt` text in `index.html`.
- Update the name, bio, hobbies, dislikes and social links in `index.html` to reflect your profile.
- Tweak colors and spacing in `assets/css/style.css`.

## Testing

This is a simple static project. Manual testing steps:

1. Open `index.html` in a browser and verify layout at different widths.
2. Confirm the clock updates and the `datetime` attribute changes.
3. Click social icons to verify links open in a new tab.

## Contribution

Contributions are welcome. Suggested workflow:

1. Fork the repo.
2. Create a branch: `feature/my-change`.
3. Make changes, commit and push.
4. Open a pull request with a clear description of your changes.

## License

This project is provided under the MIT License.

## Author

Profile content in this repo belongs to the original author
