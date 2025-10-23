# VPN Check – IP / Country / Browser

A tiny static web app (HTML + CSS + JS) that shows your public IP, country/city (via IP geolocation), time zone, and basic client info (browser, OS, language).

## Demo
Open `index.html` locally or host on GitHub Pages.

## Features
- Public IP lookup (`api.ipify.org`, fallback to `api64.ipify.org`)
- Geo by IP (`ipapi.co`) – country, city, ASN/ISP
- Client info – browser, OS (UA-CH fallback to UA), language, time zone
- 1 screen, responsive layout, no build step

## Stack
- HTML5, CSS3
- Vanilla JS (`fetch`, Intl API)
- No frameworks, no bundlers

## How it works
- `script.js` fetches IP → fetches geo → fills DOM fields.

## Privacy
No tracking. API calls are made directly from the browser to public services.

## Running locally
Just open `index.html` in a browser.  
(For UA-Client Hints, use `http://localhost` instead of `file://`.)

## Credits
- IP: https://api.ipify.org  
- Geo: https://ipapi.co

