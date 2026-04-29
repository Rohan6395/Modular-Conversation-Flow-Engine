# Messenger - Flow Management System

A Node.js Express API for managing user flow modules with Prisma ORM as the database layer.

## Features

- User flow module management
- Question and answer tracking
- Module progress tracking
- State management for user sessions

## Tech Stack

- **Framework**: Express.js
- **Database**: Prisma ORM
- **Runtime**: Node.js
- **Language**: JavaScript (CommonJS)

## Installation

```bash
# Clone or navigate to the project directory
cd massanger

# Install dependencies
npm install
```

## Setup

### Environment Variables

Create a `.env` file in the root directory (if needed):

```env
DATABASE_URL="your-database-url"
```

### Database Migration

Run Prisma migrations:

```bash
npx prisma migrate dev
```

### Seed Database

Populate the database with initial data:

```bash
npm run seed
```

## Running the Server

```bash
node src/app.js
```

The server will start on `http://localhost:3000`

Health check: `GET http://localhost:3000/`

## API Endpoints

### Start Module
```
POST /api/flow/start
Content-Type: application/json

{
  "userId": "uuid",
  "moduleId": "uuid"
}
```

### Get Current Question
```
GET /api/flow/current/:userId
```

### Answer Question
```
POST /api/flow/answer
Content-Type: application/json

{
  "userId": "uuid",
  "optionId": "uuid",
  "answerText": "optional answer text"
}
```

### Resume Flow
```
GET /api/flow/resume?userId=uuid&questionId=uuid
```

## Project Structure

```
├── src/
│   ├── app.js                 # Express server setup
│   ├── controllers/           # Request handlers
│   │   └── flowController.js
│   ├── routes/                # API routes
│   │   └── flowRoutes.js
│   ├── services/              # Business logic
│   │   └── flowServices.js
│   └── utils/                 # Utilities
│       └── prisma.js          # Prisma client
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── seed.js                # Database seeding
│   └── migrations/            # Database migrations
├── package.json
└── README.md
```

## Development

- All routes are prefixed with `/api/flow`
- Error handling returns appropriate HTTP status codes
- Request body validation is implemented for all endpoints

## License

ISC
