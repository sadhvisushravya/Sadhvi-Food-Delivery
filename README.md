# Food Delivery Website

A food ordering website where customers can browse restaurant dishes, add items to a cart, and enter delivery details. This was created as a team mini project for Web Technologies (UE19CS204).

## Features

- Restaurant menu with food and dessert items
- Add items to the cart, remove them, and view the total
- Signup form connected to a MongoDB-backed server
- Delivery details form

## Tech stack

- **Frontend:** React, React Router, Reactstrap, styled-components
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose

## Project structure

- `food-delivery/` — React frontend
- `Signup/` — Express server for signup
- `food-delivery.pptx` — Project presentation

## Requirements

Install [Node.js and npm](https://nodejs.org/), and have MongoDB running locally.

## Run locally

Start MongoDB first. Then open two terminals from the project root.

**Terminal 1 — start the signup server:**

```bash
cd Signup
npm install
node server.js
