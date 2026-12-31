# Front-end notes

Why some of the front-end code is the way it is. The code has no comments, so quirks and workarounds are recorded here.

## Design

- **The look follows nelsonroberto.com**: a manuscript sheet with a red margin line, a taped photo and typewriter headings, and kraft paper on navy in dark mode. The colors in `assets/css/tokens.css` come from that site's theme. Nothing keeps the two in sync, so a change there has to be copied here.
- **Text on the soft blue is navy, not white.** White on `#85a6de` has a contrast of about 2.5:1, and 4.5:1 is the minimum for text.
- **Dark mode follows the system setting.** There is no switch.
- **The signup button moves.** On phones it sits at the top of the page, because a floating button covered the text of the cards.

## Links and pictures

- **Links are in `data/links.yaml`.** Each has an `image` from `assets/` or an `icon` from `assets/icons/`. `opensSignup: true` opens the signup dialog instead of a page.
- **Save pictures in sRGB before adding them.** Hugo drops the color profile when it resizes, so a wide-color photo from a phone comes out dull.
- **Icons are from [Feather](https://feathericons.com)** (MIT license). The heading font is Special Elite (Apache license).

## Signup dialog

- **The dialog opens and closes without a script** in browsers that support `commandfor` and `closedby`. `assets/js/dialog-fallbacks.js` does it in the others. Safari didn't support `closedby` as of December 2026.
- **The form comes from Ghost** and loads in a frame. `.signup-form` is set to `color-scheme: light`, because the frame gets an opaque white background in dark mode otherwise.
- **The tests block every outside request**, so they never reach Ghost or the analytics server.

## Analytics

The Plausible script is left out of the pages `hugo server` shows. The domain in `hugo.yaml` has to exist as a site on stats.coto.studio before visits are counted.
