// // index.js
// import express from "express";
// import connectToMongo from "./db.js";

// const app = express();

// // Connect to MongoDB
// connectToMongo();

// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("Server Running & DB Connected!");
// });

// const PORT = 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

const connectToMongo = require('./db');   // Make sure file name is db.js, not dbs.js
const express = require('express');
var cors = require('cors')

const app = express();
const port = 5000;

app.use(cors())
app.use(express.json());

// connect to MongoDB
connectToMongo();

// Availables Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

app.listen(port, () => {
    console.log(`Notebook Backend listening at http://localhost:${port}`);
});
