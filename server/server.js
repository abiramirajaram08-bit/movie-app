const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

// Load movies from JSON file
const movies = JSON.parse(
  fs.readFileSync(path.join(__dirname, "movies_metadata.json"), "utf8")
);

// List all movies
app.get("/api/movies", (request, response) => {
  const list = movies.map(({ id, title, tagline, vote_average }) => ({
    id,
    title,
    tagline,
    vote_average,
  }));
  response.json({ data: list });
});

// Get single movie by ID
app.get("/api/movies/:id", (request, response) => {
  const movie = movies.find((m) => String(m.id) === String(request.params.id));
  if (!movie) return response.status(404).json({ error: "Movie not found" });
  response.json({ data: movie });
});

// Port switching
let port;
if (process.env.NODE_ENV === "production") {
  port = process.env.PORT || 3000;
  app.use(express.static(path.join(__dirname, "../build")));
  app.get("*", (req, res) =>
    res.sendFile(path.join(__dirname, "../build", "index.html"))
  );
} else {
  port = 3001;
}

app.listen(port, () => console.log(`❇️ Express server is running on port ${port}`));