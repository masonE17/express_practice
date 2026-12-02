import express from "express";

const router = express.Router();

router.get("/upper/:word", (req, res) => {
    const word = req.params.word;
    if (/\d/.test(word)) {
        res.status(400).json({ error: "Word cannot contain digits" });
    }
    res.json({ result: word.toUpperCase() });
});

router.get("/length/:word", (req, res) => {
    const word = req.params.word;
    res.json({ result: word.length });
});

router.get("/palindrome/:word", (req, res) => {
    const word = req.params.word.toLowerCase();
    let size = word.length - 1;
    for (let i = 0; i < word.length / 2; i++) {
        if (word[i] !== word[size - i]) {
            res.status(200).json({ result: false });
            return;
        }
    }
    res.status(200).json({ result: true });
});

export default router;