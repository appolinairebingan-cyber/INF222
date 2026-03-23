const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Connexion DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/articles", require("./routes/articleRoutes"));

// Lancement serveur
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});