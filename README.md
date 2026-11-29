# Makaanly

**Real Estate Marketplace for Pakpattan** — houses, plots, shops and offices, listed only by verified agents. Contact agents directly on WhatsApp or phone, or send an enquiry through the website. Available in English and Urdu.

**Author:** Ayesha Madni

## Project structure

```
Makaanly/
├── frontend/          React + Vite + Tailwind CSS
│   └── src/
│       ├── components/   Navbar, Footer, PropertyCard
│       ├── pages/        Home, Properties, PropertyDetail, Login, Register, AddProperty, MyEnquiries
│       ├── data/         Sample listings + helpers
│       ├── i18n.js       English / Urdu strings
│       └── store.js      Demo-mode storage (localStorage)
├── backend/           Node.js + Express + MongoDB
│   ├── config/        Database connection
│   ├── models/        User (agent), Property, Enquiry
│   ├── routes/        auth, properties, enquiries
│   ├── middleware/    JWT auth + verified-agent check
│   └── server.js
└── README.md
```

## Tech stack

| Technology | Purpose |
|---|---|
| React + Vite | Frontend |
| Tailwind CSS | Styling |
| Node.js + Express | REST API backend |
| MongoDB (Mongoose) | Database |
| JWT + bcrypt | Secure agent authentication |
| Cloudinary | Property pictures (optional) |
| Google Maps API | Location maps (optional) |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## Run locally

**Frontend**

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

**Backend**

```bash
cd backend
npm install
cp .env.example .env   # fill in MONGODB_URI and JWT_SECRET
npm run dev            # http://localhost:5000
```

## API

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Register as an agent |
| POST | `/api/auth/login` | Agent login (returns JWT) |
| GET | `/api/auth/me` | Current agent profile |
| GET | `/api/properties` | Approved properties (filters: category, purpose, maxPrice, q) |
| GET | `/api/properties/:id` | Single property |
| POST | `/api/properties` | Create listing (verified agents only, starts as pending) |
| PUT / DELETE | `/api/properties/:id` | Owner updates / deletes a listing |
| POST | `/api/enquiries` | Buyer sends an enquiry |
| GET | `/api/enquiries/mine` | Agent's enquiries |

## Notes

- The live frontend currently runs in demo mode: sample listings are clearly labelled, and agent accounts/listings are stored in the browser. The backend above is the production API (MongoDB + JWT) ready to deploy on Render with a MongoDB Atlas database.
- Property images can be uploaded via Cloudinary once an account is connected; the `images` field stores Cloudinary URLs.
- Only verified agents can list properties: new agents start unverified and new listings start as `pending` until the Makaanly admin approves them.
