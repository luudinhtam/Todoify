import express, { request, response } from "express";
import taskRoute from "./routes/tasksRouters.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

// THIS file is entry file of Express.js server. Its main goal is use to config server, connect to database, register routers and start listening request from user

dotenv.config(); // Read file .env and take environment variables into process.env
// What is process.env: is an Object in Node.js use to access application's Environment Variables
// process: represent a running Node.js process
// env: contains Environment Variables of that process

const PORT = process.env.PORT || 5001;

const app = express(); // = express() : create an Express application
// app is an center object, use to config and manage server

connectDB(); // connect to Database

app.use("/api/tasks", taskRoute); // .use : register middleware, register Routers
// middleware: functions are executed while handling HTTP request

app.listen(PORT, () => {
  //.listen : start server - initialize HTTP server and allow server listen to requests send to PORT
  console.log(`Server start on port ${PORT}`);
});
