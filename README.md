# leftovers

**Leftovers (R'ATE)** is a restaurant and menu-item review app built by a 4-person team for UCR CS180, with a React Native (Expo) frontend, a Node.js/Express backend, PostgreSQL, and a Python recommendation service.

> This is my fork of [arieen17/leftovers](https://github.com/arieen17/leftovers).

## My Contributions (Jonathan Backues)

I led the backend and infrastructure.

- **Backend API**: Designed and built the Node.js/Express REST API, with routes for auth, users, restaurants, menu items, reviews, review interactions (likes and comments), maps, and recommendations.
- **Auth**: JWT-based authentication with bcrypt password hashing.
- **Database**: Designed the PostgreSQL schema (users, restaurants, menu items, reviews, comments), with migrations and seed data, hosted on AWS RDS.
- **Recommendation service**: Built a Python microservice (FastAPI, pandas, scikit-learn) that does collaborative filtering using cosine similarity over user–item ratings, with a popularity-based fallback for new users.
- **Deployment**: Set up and deployed the backend on AWS EC2.
- **Integration**: Connected most of the React Native frontend to the backend API, including login/signup, profiles, likes, comments, and review creation.

*Some of my commits appear under "EC2 Default User" because they were made directly from the deployment server.*

## Original project README

CS180 - Leftovers

## Expo starter

A plain project with the usual suspects set up:

- Expo Router
- Nativewind
- ESLint & Prettier
- TypeScript

## To packages to install

- `npm i`
- `npm install react-native-maps`
- `npm install expo-notifications`
- `npm install expo-image-picker`
- `npm install expo-location`

## To Use

- Download the Expo Go App
- Run `npm run start`
- Scan the QR code to see on mobile
- Or can use web application version of app (some design may differ due to different platform)

# Testing Setup with Jest

## Installation Commands

Inside your project root directory:

```bash
npm install --save-dev jest jest-expo @testing-library/react-native @testing-library/jest-native @types/jest react-test-renderer
```

### Run FrontEnd Tests:

```bash
npm test src/components/__tests__/components.test.tsx
```

### Run Backend Tests (cd into leftovers/backend):

```bash
npm test
```

### Run Tests w/ Coverage:

```bash
npm run test:coverage
```

### Configuration

The backend and recommendation service read database settings from environment variables (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`). See `recommendation-service/.env.example`. The original AWS deployment (RDS, S3, EC2) is no longer maintained.

