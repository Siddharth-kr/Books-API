require("dotenv").config();

const connectDB = require("../config/db");
const Book = require("../models/Book");

const seedBooks = async () => {
  await connectDB();
  await Book.deleteMany();

  await Book.insertMany([
    {
      name: "Clean Code",
      description: "A handbook of agile software craftsmanship",
      author: "Robert C. Martin",
      publishDate: "2008-08-01"
    },
    {
      name: "Clean Architecture",
      description: "A guide to software structure and design principles",
      author: "Robert C. Martin",
      publishDate: "2017-09-20"
    },
    {
      name: "Refactoring",
      description: "Improving the design of existing code",
      author: "Martin Fowler",
      publishDate: "1999-07-08"
    },
    {
      name: "Patterns of Enterprise Application Architecture",
      description: "Enterprise application design patterns and best practices",
      author: "Martin Fowler",
      publishDate: "2002-11-15"
    },
    {
      name: "Design Patterns",
      description: "Elements of reusable object-oriented software",
      author: "Erich Gamma",
      publishDate: "1994-10-31"
    },
    {
      name: "Java",
      description: "Best practices for the Java programming language",
      author: "Joshua Bloch",
      publishDate: "2008-05-28"
    },
    {
      name: "Java Concurrency in Practice",
      description: "Multithreading and concurrency concepts in Java",
      author: "Brian Goetz",
      publishDate: "2006-05-19"
    },
    {
      name: "You Don't Know JS",
      description: "Deep dive into JavaScript core mechanisms",
      author: "Kyle Simpson",
      publishDate: "2015-12-27"
    },
    {
      name: "Eloquent JavaScript",
      description: "A modern introduction to JavaScript programming",
      author: "Marijn Haverbeke",
      publishDate: "2018-12-04"
    },
    {
      name: "The Pragmatic Programmer",
      description: "Your journey to mastery in software development",
      author: "Andrew Hunt",
      publishDate: "1999-10-30"
    },
    {
      name: "Domain-Driven Design",
      description: "Tackling complexity in the heart of software",
      author: "Eric Evans",
      publishDate: "2003-08-30"
    },
    {
      name: "Introduction to Algorithms",
      description: "Comprehensive guide to algorithms and data structures",
      author: "Thomas H. Cormen",
      publishDate: "2009-07-31"
    },
    {
      name: "Cracking the Coding Interview",
      description: "189 programming questions and solutions",
      author: "Gayle Laakmann McDowell",
      publishDate: "2015-07-01"
    },
    {
      name: "System Design Interview",
      description: "An insider’s guide to system design interviews",
      author: "Alex Xu",
      publishDate: "2020-06-01"
    },
    {
      name: "Operating System Concepts",
      description: "Core concepts of modern operating systems",
      author: "Abraham Silberschatz",
      publishDate: "2018-04-30"
    },
    {
      name: "Computer Networks",
      description: "Networking principles and protocols",
      author: "Andrew S. Tanenbaum",
      publishDate: "2010-10-13"
    },
    {
      name: "Database System Concepts",
      description: "Fundamentals of database systems and SQL",
      author: "Abraham Silberschatz",
      publishDate: "2019-01-09"
    },
    {
      name: "The Mythical Man-Month",
      description: "Essays on software engineering and project management",
      author: "Frederick P. Brooks Jr.",
      publishDate: "1995-08-12"
    }
  ]);

  console.log("books seeded");
  process.exit();
};

seedBooks();
