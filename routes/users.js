import express from "express";
import { BadRequestError, NotFoundError } from "../errors.js";
import requireToken from "../middleware/requireToken.js";

const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];

const router = express.Router();

router.use(requireToken);
router.get("/:id", (req, res) => {
    const userID = parseInt(req.params.id);
    if (isNaN(userID)) {
        throw new BadRequestError("400: Invalid user ID");
    }
    const user = users.find((u) => u.id === userID);
    if (!user) {
        throw new NotFoundError("404: User not found");
    }
    res.json(user);
});

export default router;