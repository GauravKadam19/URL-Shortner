# SnapLink — URL Shortener with Analytics

A full-stack URL shortening service built with Node.js and Express, featuring JWT-based authentication and a per-link analytics dashboard tracking clicks, device type, and geolocation.

## Features

- Collision-resistant unique short code generation
- JWT-based authentication with middleware-protected routes
- Click analytics: device type, browser, geolocation, and timestamp per click
- Per-link dashboard showing total clicks, device breakdown, and country breakdown
- RESTful API design following MVC architecture

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Auth:** JWT, cookie-based sessions
- **Views:** EJS, Bootstrap
- **Utilities:** ua-parser-js (device/browser detection), geoip-lite (IP geolocation)

