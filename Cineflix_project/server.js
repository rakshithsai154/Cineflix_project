const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 2024;

app.use(bodyParser.json());

const mongoURI = "mongodb://127.0.0.1:27017/CineflixDb";
mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "Home.html"));
});

app.get("/Series", (req, res) => {
  res.sendFile(path.join(__dirname, "Series.html")); 
});

app.get("/Game_of_Thrones", (req, res) => {
    res.sendFile(path.join(__dirname, "Game_of_Thrones.html"));
});

app.get("/Movies", (req, res) => {
  res.sendFile(path.join(__dirname, "Movies.html")); 
});

app.get("/maze_runner", (req, res) => {
    res.sendFile(path.join(__dirname, "The maze runner.html"));
});
  
app.get("/Battleship", (req, res) => {
    res.sendFile(path.join(__dirname, "Battleship.html"));
});

app.get("/Edge_of_tomorrow", (req, res) => {
    res.sendFile(path.join(__dirname, "Edge_of_tomorrow.html"));
});

app.get("/Free_guy", (req, res) => {
    res.sendFile(path.join(__dirname, "Free_guy.html"));
});

app.get("/stylee.css", (req, res) => {
  res.sendFile(path.join(__dirname, "stylee.css"));
});

app.get("/images/:imageName", (req, res) => {
  res.sendFile(path.join(__dirname, "images", req.params.imageName));
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "404.html")); 
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});