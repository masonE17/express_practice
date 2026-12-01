import express from "express";

const router = express.Router();
const movies = [
  { id: 1, title: "Inception", genre: "scifi" },
  { id: 2, title: "Titanic", genre: "drama" },
  { id: 3, title: "Interstellar", genre: "scifi" },
];

router.get("/", (req, res) => {
    const genre = req.query.genre;
    if (genre) {
        const filteredMovies = [];
        for (let i = 0; i < movies.length; i++) {
            if (movies[i].genre === genre) {
                filteredMovies.push(movies[i]);
            }
        }
        if (filteredMovies.length === 0) {
            res.status(404).json({ message: "No movies found for the specified genre" });
            return;
        }
        res.json(filteredMovies);
    } else {
        res.json(movies);
    }
});

router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        res.status(400).json({ message: "Invalid ID" });
        return;
    }
    for (let i = 0; i < movies.length; i++) {
        if (movies[i].id === id) {
            res.json(movies[i]);
            return;
        }
    }
    res.status(404).json({ message: "Movie not found" });
});

export default router;