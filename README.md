# Pet Adoption Website

A full-stack pet adoption website with a modern pastel UI, responsive layout, and a Node.js + Express backend with MongoDB.

## Project structure

- `frontend/`
  - `index.html` - main landing page
  - `pet.html` - pet details and adoption form
  - `style.css` - visual styles
  - `script.js` - client-side pet loading, search, and contact feedback
- `backend/`
  - `server.js` - Express server and API routes
  - `db.js` - MongoDB connection and sample seed data
  - `models/Pet.js` - pet schema
  - `package.json` - dependencies and start scripts

## Features

- Responsive design for mobile and desktop
- Modern pastel UI with rounded cards and shadows
- Dynamic pet listing fetched from backend
- Search and filter pets by name, breed, or type
- Pet details page
- Adoption form with validation and success message
- Contact section with client-side feedback

## Requirements

- Node.js 18+ installed
- MongoDB running locally or a MongoDB URI

## Getting started

1. Open a terminal and install backend dependencies:

```bash
cd backend
npm install
```

2. Create a `.env` file in `backend/` if you want to use a custom MongoDB URI:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/pet-adoption
```

3. Start the backend server:

```bash
npm run dev
```

4. Open `frontend/index.html` in your browser, or serve the folder using a static server.

> If you start the backend server and then open the frontend file directly, ensure the browser can reach `http://localhost:5000`.

## API

- `GET /pets` - returns all pets
- `GET /pets/:id` - returns details for one pet
- `POST /adopt` - submit an adoption request

## Notes

- `backend/db.js` seeds sample pet data into MongoDB when the database is empty.
- Update `frontend/script.js` and `frontend/pet.html` to change the API base URL if needed.
# PET-ADOPTION-WEBSITE
# PET-ADOPTION-WEBSITE
# PET-ADOPTION-WEBSITE
# PET-ADOPTION-WEBSITE
# PET-ADOPTION-WEBSITE
