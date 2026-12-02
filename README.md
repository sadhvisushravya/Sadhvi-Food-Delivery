# Food Delivery Website

A food ordering website where customers can browse restaurant dishes, add items to a cart, and enter delivery details. This was created as a team mini project for Web Technologies (UE19CS204).

## Features

- Menu with mains and desserts, a "food of the day" banner and real photos
- Cart with quantity controls, running totals and a saved cart (kept after a page refresh)
- Sign up and login (passwords hashed with bcrypt, sessions use signed tokens)
- Checkout with a delivery address form and Cash on Delivery
- Order history for each customer
- Order prices are calculated on the server, so totals cannot be changed from the browser

## Tech stack

- **Frontend:** React, React Router, styled-components, Axios
- **Backend:** Node.js, Express.js, JSON Web Tokens
- **Database:** MongoDB with Mongoose

## Project structure

- `food-delivery/` — React frontend
- `Signup/` — Express API (signup, login and orders)
- `netlify.toml` — Netlify (frontend hosting) settings
- `render.yaml` — Render (backend hosting) settings
- `food-delivery.pptx` — Project presentation

## API

| Method | Path | Needs login | Purpose |
| --- | --- | --- | --- |
| POST | `/signup` | No | Create an account |
| POST | `/login` | No | Log in and receive a token |
| POST | `/orders` | Yes | Place a Cash on Delivery order |
| GET | `/orders` | Yes | List your own orders |

Menu prices live in `Signup/menu.js` (the server) and `food-delivery/src/data/menu.js` (the website). Keep them in sync when you change the menu.

## Run locally

Install [Node.js](https://nodejs.org/) 18 or newer and have MongoDB running locally (or use a free [MongoDB Atlas](https://www.mongodb.com/atlas) database). Then open two terminals from the project root.

**Terminal 1 — start the API:**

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
| `Signup/` | `JWT_SECRET` | Secret used to sign login tokens (Render generates one for you) | a temporary random value |
| `food-delivery/` | `REACT_APP_API_URL` | Address of the API (set before building) | `http://localhost:3002` |

Examples are in `Signup/.env.example` and `food-delivery/.env.example`. Never commit real connection strings or passwords.

## Free hosting

The project can be hosted for free with three services:

1. **MongoDB Atlas** (database) — create a free cluster, add a database user, allow network access, and copy the connection string.
2. **Render** (API) — create a Blueprint from this repository (it reads `render.yaml`). Set `MONGODB_URI` to the Atlas connection string and `CORS_ORIGIN` to the website address.
3. **Netlify** (website) — import this repository (it reads `netlify.toml`) and set `REACT_APP_API_URL` to the Render API address.

Render's free service sleeps when idle, so the first signup after a quiet period can take about a minute.

## Notes

- This is an academic demo. Payment is Cash on Delivery only, and orders are saved but there is no restaurant dashboard to process them.
- The images were created with an AI image generator.
- Password reset and social login are not included.

## Contributors

Add the names and GitHub profiles of everyone who contributed to the team project:

- [Your name](your-profile-link)
- [Teammate name](teammate-profile-link)

## Course

Web Technologies (UE19CS204)
