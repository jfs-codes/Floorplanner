## Floorplanner

Design your home or just a room. Create precise floorplans and add furniture.

### How to run

Requires Node.js 22.5 or newer for node:sqlite.

1. Install dependencies:

cd server
npm install

cd client
npm install

2. Create a .env file in both server and client by copying .env.example and fill in the values.

3. Create the database

cd server
npm run create-database

4. Start the server and client

cd server
npm run start-dev

cd client
npm run dev

5. open http://localhost:5173/