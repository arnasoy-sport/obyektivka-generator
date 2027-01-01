# Obyektivka Generator

A small browser app that creates an *obyektivka* (ma'lumotnoma), the personal reference sheet commonly requested by employers and public institutions in Uzbekistan, as an editable Word file.

An obyektivka contains sensitive details: birth date, work history and relatives. This app therefore has no backend. The page's Content Security Policy blocks network connections, and nothing is stored after the tab is closed.

## Features

- Word (.docx) output in A4 format
- Headings in Uzbek Latin or Cyrillic script
- Optional 3×4 photo, work history and table of relatives
- No account, tracking or server

Text entered by the user is not transliterated.

## Use

Download the repository and open `index.html` in a modern browser.

## Development

Tests need Node.js 20 or later:

```
npm test
```

`document.js` builds the document, `app.js` runs the form, and `vendor/docx.js` is an unmodified copy of [docx](https://github.com/dolanmiu/docx) 9.24.0 (MIT).

## Status

Early version (0.1.0). Layout requirements can differ between institutions, so check the result before submitting it. Please do not post real personal data in issues.

## O‘zbekcha

Obyektivkani brauzerning o‘zida Word faylga tayyorlaydigan dastur. Ma’lumotlar serverga yuborilmaydi va saqlanmaydi. Foydalanish uchun `index.html` faylini oching.

## License

MIT. See [LICENSE](LICENSE).
