import express, { request, response } from "express";
import taskRoute from "./routes/tasksRouters.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";

// THIS file is entry file of Express.js server. Its main goal is use to config server, connect to database, register routers and start listening request from user

dotenv.config(); // Read file .env and take environment variables into process.env
// What is process.env: is an Object in Node.js use to access application's Environment Variables
// process: represent a running Node.js process
// env: contains Environment Variables of that process

const PORT = process.env.PORT || 5001;

const app = express(); // = express() : create an Express application
// app is an center object, use to config and manage server

// Middleware
app.use(express.json()); // Check whether data in request is json or not. If yes, change json to object.
// If there isn't this line, each router has to parse json.

app.use(cors({ origin: "http://localhost:5173" }));

app.use("/api/tasks", taskRoute); // .use : register middleware, register Routers
// middleware: functions are executed while handling HTTP request
// Middleware: a checkpoint that every request must go through before getting to router
// ex: express.json(), logger (show information when calling api), auth

// connect to Database
connectDB().then(() => {
  app.listen(PORT, () => {
    //.listen : start server - initialize HTTP server and allow server listen to requests send to PORT
    console.log(`Server start on port ${PORT}`);
  });
});
