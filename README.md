# Hasnain Tahir - Portfolio

**Live website:** [hasnain-nine.vercel.app](https://hasnain-nine.vercel.app/)

A responsive personal portfolio website built with HTML, CSS, JavaScript, and Bootstrap. The site includes a short animated splash screen, portfolio sections, and a dark/light theme toggle.

## Getting started

### Requirements

- Node.js

### Run locally

From the project directory, start the built-in Node.js server:

```bash
npm start
```

Then open [http://localhost:3000](http://localhost:3000) in your browser. You can also run the server with `node server.js`.

To use a different port, set the `PORT` environment variable before starting the server. For example, in PowerShell:

```powershell
$env:PORT = 3001
npm start
```

## Pages and routes

The portfolio is served from `public/`.

| Route | Content |
| --- | --- |
| `/` | Home page and portfolio sections |
| `/about` | About route |
| `/projects` or `/portfolio` | Projects route |
| `/skills` | Skills route |
| `/contact` | Contact route |

These routes are mapped by `server.js`. If the mapped page file is unavailable, the server falls back to the home page. Other unknown routes without a file extension also fall back to the home page.

## Features

- Responsive layout for mobile, tablet, and desktop
- Animated splash screen with a skip button and automatic dismissal
- Splash animations respect the browser's reduced-motion preference
- Dark and light themes, with the selected theme saved in the browser
- Portfolio sections for introduction, about, projects, skills, and contact
- Bootstrap 5 components and Bootstrap Icons
- Node.js HTTP server with no external npm dependencies

## Project structure

```text
.
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html
    ├── css/
    │   ├── bootstrap.min.css
    │   └── style.css
    ├── js/
    │   └── main.js
    ├── bootstrap-icons/
    └── images/
```

## Technologies

- HTML5, CSS3, and JavaScript
- Bootstrap 5 and Bootstrap Icons
- Node.js built-in HTTP module
