# Marketplace Backend Prototype

This repository contains a simple Node.js/Express server implementing a minimal backend for the **AUKTA Marketplace** micro‑jobs platform. It is designed as a starting point that you can import into Firebase (e.g., Cloud Functions) and extend as needed.

## Features

* **Jobs API** – exposes an endpoint to list all available jobs and an endpoint to accept a job. Accepting a job marks it as active, credits the user’s wallet with the job reward, and unlocks the next skill.
* **Skills API** – stores a simple list of user skills and unlocks new skills as jobs are completed.
* **Wallet API** – maintains a wallet balance with a history of transactions. Allows withdrawal to reset the balance.
* **Login Endpoint** – provides a demonstration login route that accepts any OTP and returns a dummy session token. Replace this with proper authentication when integrating in production.

### Endpoints

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `GET` | `/api/jobs` | Returns the list of jobs. |
| `POST` | `/api/jobs/:id/accept` | Accepts the job with the given ID, credits the wallet, and unlocks the next skill. |
| `GET` | `/api/skills` | Returns the list of user skills (and whether they are unlocked). |
| `GET` | `/api/wallet` | Returns the current wallet balance and transaction history. |
| `POST` | `/api/wallet/withdraw` | Withdraws the entire balance (resets to zero). |
| `POST` | `/api/login` | Demo login route that returns a token. |

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

The API will be available on `http://localhost:5000`. When deploying to Firebase Functions or another serverless platform, adjust the port and export the Express app accordingly.

## Next Steps

This prototype uses in‑memory storage for jobs, skills, and wallet data. For production use, persist data in a database (e.g., Firestore or Postgres), implement authentication and authorization, and add more robust job matching, validation, and payment flows.