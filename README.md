# Standard Minute Value (SMV) Tool

[![Standard minute value tool with study record and element breakdown](docs/screenshot.png)](https://rmilburn1980.github.io/SMV-TOOL/)

[Try it live](https://rmilburn1980.github.io/SMV-TOOL/) · [Portfolio hub](https://rmilburn1980.github.io/)

Run a time study, then calculate the standard minute value, line efficiency and production targets. Includes a formula reference, practice problems and MOST sequence models.

It is a single HTML page with no build step and no server. Data stays in your browser. Chart code is served from the `vendor` folder.

**Tests.** Browser tests run on every pull request in Chromium, Firefox and WebKit. To run them yourself: `npm ci`, `npx playwright install chromium`, then `npm test`.

Part of my portfolio: https://rmilburn1980.github.io/

The tool is decision support only. Check any target against your own time study before using it.
