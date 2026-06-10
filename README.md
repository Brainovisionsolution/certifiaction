# Certification Roadmaps Static Site

This site uses only static HTML, CSS, and vanilla JavaScript.

## Files

- `index.html` - home page with searchable course cards
- `course.html` - dynamic course detail page using the `course` query parameter
- `data/courses.js` - central structured course and certification data
- `assets/script.js` - rendering, accordion behavior, search, and WhatsApp CTA logic
- `assets/styles.css` - responsive styling

## WhatsApp CTA

Update `WHATSAPP_NUMBER` in `assets/script.js`:

```js
const WHATSAPP_NUMBER = "91XXXXXXXXXX";
```

Course pages automatically include the selected course name in the WhatsApp message.
