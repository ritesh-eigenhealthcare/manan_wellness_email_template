# Manan Wellness email template studio

A visual editor for on-brand emails. Edit the doctor invitation (or start blank) on a live canvas, preview desktop and mobile, save templates in your browser, and export email-client-safe HTML.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # renderer, sanitiser, checks, contrast
npm run lint
npm run build
```

## Sending an email

1. Open a template, edit text, images and sections on the canvas.
2. Host the files in `public/images` (logo, illustration, icons) at a public https address (the folder itself, so `https://example.com/template/manan-logo.png`), and set that as the **hosted image base URL** in Template settings (or in the export dialog).
3. Click **Export HTML**, fix anything in "Before you send", then copy or download the HTML and paste it into your email platform.
4. Send a test to Gmail, Outlook and Apple Mail before a real send.

See `DESIGN.md` for the design system and `folder-structure.md` for how the code is laid out.
