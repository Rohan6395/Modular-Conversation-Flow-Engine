# TESTING_GUIDE.md

# Backend Conversation Flow System — Testing Guide

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Generate Prisma Client

```bash
npx prisma generate
```

### 3. Run Database Migration

```bash
npx prisma migrate dev --name init
```

### 4. Seed Initial Data

```bash
node prisma/seed.js
```

### 5. Start Server

```bash
node src/app.js
```

Server runs on:

```bash
http://localhost:3000
```

---

# Recommended Testing Tools

- Postman
- Prisma Studio

Open Prisma Studio:

```bash
npx prisma studio
```

---

# API Testing Flow

---

## 1. Start Module

### Request

```http
POST /api/flow/start
```

### Example URL

```http
http://localhost:3000/api/flow/start
```

### Example Body

```json
{
  "userId": "user1",
  "moduleId": "<MODULE_ID>"
}
```

### Expected Behavior

- Creates or updates user state
- Sets current module
- Returns first question

---

## 2. Get Current Question

### Request

```http
GET /api/flow/current/:userId
```

### Example URL

```http
http://localhost:3000/api/flow/current/user1
```

### Expected Behavior

- Returns active question for the user

---

## 3. Answer Question

### Request

```http
POST /api/flow/answer
```

### Example URL

```http
http://localhost:3000/api/flow/answer
```

### Example Body

```json
{
  "userId": "user1",
  "optionId": "<OPTION_ID>"
}
```

### Expected Behavior

- Saves conversation history
- Validates option belongs to current question
- Updates user state
- Returns next valid question

---

## 4. Resume / Deep Link Validation

### Request

```http
GET /api/flow/resume?userId=user1&questionId=<QUESTION_ID>
```

### Example URL

```http
http://localhost:3000/api/flow/resume?userId=user1&questionId=<QUESTION_ID>
```

### Expected Behavior

- Returns requested question if still valid
- Otherwise returns latest valid active question

---

# Edge Cases Tested

## Invalid Option

Returns validation error.

---

## Option Belongs To Different Question

Returns validation error.

---

## Broken Flow

Handles null or invalid nextQuestionId safely.

---

## Invalid User State

Returns safe error response.

---

## Old Deep Link

Returns latest valid question instead of stale question.

---

# Project Design Notes

## State vs History Separation

The project separates:

### UserState

Stores:
- current active module
- current active question

### UserHistory

Stores:
- complete historical answers
- previously visited questions
- timestamps

This separation allows:
- flow recovery
- deep-link validation
- checkpoint-based logical resets
- complete audit history

---

# Suggested Evaluation Flow

1. Start a module
2. Answer questions sequentially
3. Verify state updates in Prisma Studio
4. Verify history persistence
5. Test invalid option selection
6. Test module switching
7. Test outdated deep-link handling
8. Verify defensive error handling

---

# Suggested Comments To Keep In Code

## Route Files

```js
// Route definitions for conversation flow APIs
```

## Service Layer

```js
// Handles core flow logic and validation
```

```js
// Ensure selected option belongs to current active question
```

```js
// Preserve history while updating active state
```

```js
// Defensive handling for broken flow transitions
```

## Resume Logic

```js
// Return latest valid question if requested question is outdated
```

## Checkpoint Logic

```js
// Checkpoint resets logical context without deleting history
```

---

# Final Notes

This project focuses on:
- defensive backend design
- clean separation of state and history
- modular conversation flow handling
- safe recovery from invalid or outdated flows
- maintainable backend structure