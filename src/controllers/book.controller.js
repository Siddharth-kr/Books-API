const Book = require("../models/Book");

exports.createBook = async (req, res) => {
  const book = await Book.create(req.body);
  res.status(201).json(book);
};

exports.exploreBooks = async (req, res) => {
  const {
    search,
    author,
    from,
    to,
    page = 1,
    limit = 10,
    sortBy = "publishDate",
    order = "desc"
  } = req.query;

  const query = {};

  // Text search (name + description)
  if (search) {
    query.$text = { $search: search };
  }

  // Author filter (case-insensitive exact)
  if (author) {
    query.author = { $regex: `^${author}$`, $options: "i" };
  }

  // Publish date range
  if (from || to) {
    query.publishDate = {};
    if (from) query.publishDate.$gte = new Date(from);
    if (to) query.publishDate.$lte = new Date(to);
  }

  const pageNum = Number(page);
  const limitNum = Math.min(Number(limit), 50);
  const skip = (pageNum - 1) * limitNum;
  const sortOrder = order === "asc" ? 1 : -1;

  const books = await Book.find(query)
    .sort({ [sortBy]: sortOrder })
    .skip(skip)
    .limit(limitNum);

  res.json(books);
};
