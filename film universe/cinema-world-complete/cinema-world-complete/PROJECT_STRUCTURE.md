# Project Structure

```
cinema-world/
├── cinema-world-enhanced.html          # Main app (LATEST - with shopping store)
├── cinema-world.html                   # Original cinema app
├── package.json                        # NPM dependencies
├── Dockerfile                          # Docker container setup
├── docker-compose.yml                  # Local dev environment
├── .gitignore                          # Git ignore patterns
├── LICENSE                             # MIT License
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml                   # GitHub Actions CI/CD
│
├── README.md                           # Project overview
├── QUICKSTART.md                       # 5-minute setup
├── GITHUB_SETUP_GUIDE.md              # GitHub deployment
├── CINEMA_WORLD_DOCUMENTATION.md      # Business & technical docs
├── DEPLOYMENT_GUIDE.md                # Scaling & deployment
├── CHANGELOG.md                       # Version history
├── PROJECT_STRUCTURE.md               # This file
│
├── docs/
│   ├── FEATURES.md                    # Feature documentation
│   ├── ACCESSIBILITY.md               # Accessibility guide
│   ├── SHOPPING.md                    # Shopping system docs
│   ├── DEPLOYMENT.md                  # Deployment guide
│   ├── API_REFERENCE.md               # Backend API docs
│   ├── DATABASE.md                    # Database schema
│   └── TROUBLESHOOTING.md             # Common issues
│
├── examples/
│   ├── basic-setup.js                 # Basic setup example
│   ├── api-integration.js              # API integration
│   ├── payment-processing.js           # Payment example
│   └── ai-agent-integration.js         # AI agent example
│
└── [Backend - Optional]
    ├── server.js                       # Express server
    ├── .env.example                    # Environment template
    ├── db/
    │   ├── schema.sql                  # Database schema
    │   └── migrations/                 # DB migrations
    ├── routes/
    │   ├── cinemas.js                  # Cinema API
    │   ├── bookings.js                 # Booking API
    │   ├── products.js                 # Shopping API
    │   └── agents.js                   # AI agents API
    ├── models/
    │   ├── Cinema.js
    │   ├── Booking.js
    │   └── Product.js
    └── lib/
        ├── claude-client.js            # Claude API client
        └── utils.js                    # Utilities

## Frontend (HTML/CSS/JS)
- Single-file React 18 application
- Responsive design (mobile-first)
- Glassmorphism aesthetic
- Dark theme optimized
- No build step required

## Backend (Optional - Node.js)
- Express server
- PostgreSQL database
- Redis caching
- Claude API integration
- Stripe payment processing

## Deployment
- Netlify/Vercel (frontend)
- AWS/GCP (backend)
- Docker containerization
- GitHub Actions CI/CD

## Documentation
- Complete README
- Feature guides
- Deployment instructions
- API documentation
- Business strategy

---

Start with **cinema-world-enhanced.html** for instant access!
