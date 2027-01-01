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

Open https://arnasoy-sport.github.io/obyektivka-generator/ in a modern browser, or download the repository and open `index.html` to work offline.

## Development

Tests need Node.js 20 or later:

```
npm test
```

`document.js` builds the document, `app.js` runs the form, and `vendor/docx.js` is an unmodified copy of [docx](https://github.com/dolanmiu/docx) 9.24.0 (MIT).

## Project status and plans

Obyektivka Generator is a new open-source project for people in Uzbekistan who need to prepare an obyektivka without sending personal data to a server. I maintain the project myself. It was first published in January 2027 and is at an early stage (0.1.0), with no usage figures yet.

I plan to use Codex to write more tests, add Latin–Cyrillic transliteration and fix problems reported by users.

Layout requirements can differ between institutions, so check the result before submitting it. Please do not post real personal data in issues.

## O‘zbekcha

Obyektivkani brauzerning o‘zida Word faylga tayyorlaydigan dastur. Ma’lumotlar serverga yuborilmaydi va saqlanmaydi. Foydalanish uchun https://arnasoy-sport.github.io/obyektivka-generator/ sahifasini oching.

## License

MIT. See [LICENSE](LICENSE).
