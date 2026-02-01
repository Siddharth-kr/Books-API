const express = require("express");
const { createBook, exploreBooks } = require("../controllers/book.controller");

const router = express.Router();

router.post("/", createBook);
router.get("/", exploreBooks);

module.exports = router;
