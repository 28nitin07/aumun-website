<p align="center">
  <img src="assets/apple-touch-icon.png" alt="Ashoka MUN Club logo" width="96">
</p>

<h1 align="center">Ashoka MUN Club website</h1>

<p align="center">
  The website of the Model United Nations club at Ashoka University, Sonipat.<br>
  <a href="https://28nitin07.github.io/aumun-website/"><strong>Visit the site</strong></a>
</p>

## About

The site introduces the club, its annual conference AUMUN and the four committees: SOCHUM, AIPPM, UNSC and the International Press Corps. It also covers registration, sponsorship and how to get in touch.

It is plain HTML, CSS and JavaScript, with no build step and nothing to install.

## Run it on your computer

```bash
git clone https://github.com/28nitin07/aumun-website.git
cd aumun-website
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## What is where

| Path | What it holds |
| --- | --- |
| `index.html` | Home page |
| `pages/` | AUMUN, committees, registrations, sponsorship, contact, terms and privacy |
| `committees/` | One page for each committee |
| `css/style.css` | All the styles, with the colours for both themes at the top |
| `frame.js` | Menu, dark mode and the scroll animations |
| `assets/` | Logo, icons and the footer artwork |

## Make a change

1. Create a branch and edit the HTML or CSS directly.
2. Check it on a phone-sized screen, and in both light and dark mode.
3. Open a pull request into `main`.

GitHub Pages publishes `main`, so anything merged there goes live within a few minutes.

- **Header and footer:** each page has its own copy, so change all 12 pages together.
- **Colours:** use the variables at the top of `css/style.css`, so both themes stay in step.
- **Motion:** keep new animations switched off for visitors who ask for reduced motion.

### Content to keep up to date

- Fees and awards in `pages/registrations.html` are from AUMUN'23.
- `pages/t&c.html` and `pages/privacy-policy.html` are short versions. The club's full text goes where the comment in each file marks it.

## Credits

- Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
- Social icons from [Tabler Icons](https://tabler.io/icons) (MIT)
- [Archivo](https://fonts.google.com/specimen/Archivo) and [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) from Google Fonts

## Contact

Email [ashoka.mun@ashoka.edu.in](mailto:ashoka.mun@ashoka.edu.in) or find the club on [Instagram](https://www.instagram.com/munatashoka/).

---

<h3 align="center">Contributors</h3>

<p align="center">
  <a href="https://github.com/28nitin07/aumun-website/graphs/contributors">
    <img src="https://contrib.rocks/image?repo=28nitin07/aumun-website" alt="Contributors to the Ashoka MUN Club website">
  </a>
</p>

<p align="center"><sub>Made with <a href="https://contrib.rocks">contrib.rocks</a>.</sub></p>
