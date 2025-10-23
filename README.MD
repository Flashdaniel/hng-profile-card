# Daniel Nweze — Multi-page Profile

A small multi-page static profile site with an accessible contact form and client-side validation. This repository contains a simple portfolio-style homepage, an About page, and a Contact page with JavaScript validation and a success UI.

## Features

- Multi-page static site (Home, About, Contact)
- Responsive CSS (mobile-first) in `assets/css/style.css`
- Client-side form validation for the contact form in `assets/js/contact.js`
  - Required-field checks for Name, Email, Subject, Message
  - Simple email format check (contains `@`) and minimum message length (10 chars)
  - Inline error messages using ARIA-friendly elements
  - Success panel shown when validation passes
- Small time updater script used on the homepage: `assets/js/updateTime.js`

## File structure (important files)

```
index.html
about/index.html
contact/index.html
assets/
	css/
		reset.css
		style.css
	js/
		index.js
		updateTime.js
		contact.js
	images/
		(icons and profile images)
README.MD
```

## How to run

This is a static site — there is no build step required. You can open `index.html` directly in your browser, but for best results (module scripts, consistent behavior, and to avoid CORS issues) serve it from a local static server.

Simple local server (Python):

```powershell
# from the project root
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Or simply open `index.html` in your browser by double-clicking it.

## Contact form validation (what it checks)

- Name: required
- Email: required and must include `@` (simple check)
- Subject: required
- Message: required and minimum 10 characters

Validation is implemented in `assets/js/contact.js`. The script uses `setCustomValidity` so the browser's native constraint API can be used together with custom inline error elements with classes `.name_error`, `.email_error`, `.subject_error`, and `.message_error`. The form uses `novalidate` to allow the custom script to manage validations and messages.

When the form validates, the script shows the `.success` element inside the contact form. The script prevents the default submit behavior (this project does not send messages to a backend).

## Accessibility notes

- Each input has `aria-describedby` pointing to a polite `aria-live` error paragraph so screen readers announce validation messages.
- Required fields show an accessible `*` marker and use semantic input types when applicable (e.g., `type="email"`).

## Testing / Manual checklist

1. Open the contact page: `contact/index.html` (or serve locally and open `http://localhost:8000/contact/`).
2. Submit with empty fields — each required field should show an inline error and the form must not submit.
3. Enter invalid email (without `@`) — you should see the email-specific error.
4. Enter a very short message (< 10 chars) — you should see a length error.
5. Fill all fields correctly and submit — `.success` element should become visible.

## Development notes / next steps

- Replace the simple email check with a stricter regex if you need stronger validation.
- Add real-time validation (validate on `input` / `blur`) to improve UX.
- Hook the form up to a backend or a serverless function to actually send messages.
- Add automated tests (Jest + jsdom or Cypress) if you want to regression-test validation behavior.

## Contributing

Feel free to open a PR with improvements. Keep commits small and focused and follow the existing project structure.

## License

This repo has no license file. If you want to publish it, add a LICENSE (for example, MIT) and a short note here.
