# Email Template Generator – Project Requirements

We need to build an **Email Template Generator** with a fully editable visual canvas, using the provided reference design and project guidelines.

### Design References
- `@reference/doctor_invitation_mail_ref.png` – Primary visual reference for the email template.
- `@DESIGN.md` – Design system and styling guidelines that must be followed throughout the application.

### Core Objective

Create an intuitive email template editor that allows users to visually create and customize professional email templates while maintaining the original design and layout.

### Core Features

1. **Editable Canvas**
   - Display the email template inside a visual editing canvas.
   - Allow users to edit text directly.
   - Add, replace, resize, and remove images.
   - Customize colors, backgrounds, typography, spacing, and alignment.
   - Add, remove, duplicate, and rearrange content sections.
   - Support editing buttons, links, headers, footers, and other email elements.

2. **Live Preview**
   - Display changes instantly while editing.
   - Provide desktop and mobile preview modes.
   - Maintain the original reference design as the default template.

3. **Template Management**
   - Save templates for future editing.
   - Create new templates from existing ones.
   - Duplicate and delete saved templates.
   - Preserve all edits when reopening a saved template.

4. **HTML Export**
   - Export the completed email as standalone HTML.
   - Copy the generated HTML to the clipboard.
   - Download the HTML file.
   - Ensure the exported HTML can be pasted into email platforms and renders as closely as possible to the canvas design.

5. **Email Compatibility**
   - Generate email-client-compatible HTML.
   - Use table-based layouts where required.
   - Inline critical CSS styles.
   - Handle image hosting and image URLs correctly.
   - Account for Gmail, Outlook, Apple Mail, and mobile email clients.

### Important Requirements

- Follow `@DESIGN.md` for the application's visual design.
- Recreate the provided doctor invitation email reference as the default template.
- Keep the editor intuitive and easy to use.
- Separate the editing experience from the final exported email HTML.
- Prioritize email rendering consistency over browser-only styling techniques.

The final result should feel like a professional email design tool rather than a basic HTML editor.