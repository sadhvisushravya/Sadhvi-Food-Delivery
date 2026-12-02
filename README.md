# Food Delivery Website

A food ordering website where customers can browse restaurant dishes, add items to a cart, and enter delivery details. This was created as a team mini project for Web Technologies (UE19CS204).

## Features

- Restaurant menu with food and dessert items
- Add items to the cart, remove them, and view the total
- Signup form connected to a MongoDB-backed API (passwords are hashed with bcrypt)
- Delivery details form

## Tech stack

- **Frontend:** React, React Router, Reactstrap, styled-components
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose

## Project structure

- `food-delivery/` — React frontend
- `Signup/` — Express API for signup
- `netlify.toml` — Netlify (frontend hosting) settings
- `render.yaml` — Render (backend hosting) settings
- `food-delivery.pptx` — Project presentation

## Run locally

Install [Node.js](https://nodejs.org/) 18 or newer and have MongoDB running locally (or use a free [MongoDB Atlas](https://www.mongodb.com/atlas) database). Then open two terminals from the project root.

**Terminal 1 — start the signup API:**

```bash
cd Signup
npm install
npm start
```

It runs at `http://localhost:3002` and uses `mongodb://localhost/signup` unless you set `MONGODB_URI`.

**Terminal 2 — start the website:**

```bash
cd food-delivery
npm install
npm start
```

Open `http://localhost:3000`. Keep both terminals running.

## Configuration

| Where | Variable | Purpose | Default |
| --- | --- | --- | --- |
| `Signup/` | `MONGODB_URI` | MongoDB connection string | `mongodb://localhost/signup` |
| `Signup/` | `CORS_ORIGIN` | Website address(es) allowed to call the API, comma separated | `http://localhost:3000` |
| `Signup/` | `PORT` | Port the API listens on | `3002` |
| `food-delivery/` | `REACT_APP_API_URL` | Address of the signup API (set before building) | `http://localhost:3002` |

Examples are in `Signup/.env.example` and `food-delivery/.env.example`. Never commit real connection strings or passwords.

## Free hosting

The project can be hosted for free with three services:

1. **MongoDB Atlas** (database) — create a free cluster, add a database user, allow network access, and copy the connection string.
2. **Render** (API) — create a Blueprint from this repository (it reads `render.yaml`). Set `MONGODB_URI` to the Atlas connection string and `CORS_ORIGIN` to the website address.
3. **Netlify** (website) — import this repository (it reads `netlify.toml`) and set `REACT_APP_API_URL` to the Render API address.

Render's free service sleeps when idle, so the first signup after a quiet period can take about a minute.

## Notes

- This is an academic demo. The menu, cart and delivery form run in the browser; only signup talks to the API.
- There is no login yet, so accounts can be created but not used to sign in.

## Contributors

Add the names and GitHub profiles of everyone who contributed to the team project:

- [Your name](your-profile-link)
- [Teammate name](teammate-profile-link)

## Course

Web Technologies (UE19CS204)
