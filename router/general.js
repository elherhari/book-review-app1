const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Tâche 6 : Enregistrer un nouvel utilisateur
public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (username && password) {
    if (!isValid(username)) {
      users.push({ "username": username, "password": password });
      return res.status(200).json({ message: "User successfully registered. Now you can login" });
    } else {
      return res.status(404).json({ message: "User already exists!" });
    }
  }
  return res.status(404).json({ message: "Unable to register user." });
});

// Tâche 1 : Obtenir la liste des livres disponibles
public_users.get('/', function (req, res) {
  res.send(JSON.stringify(books, null, 4));
});

// Tâche 10 : Obtenir tous les livres avec Promises
public_users.get('/books-promise', function (req, res) {
  const getBooksPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(books);
    }, 600);
  });

  getBooksPromise
    .then(data => res.send(JSON.stringify(data, null, 4)))
    .catch(err => res.status(500).json({ message: "Error fetching books" }));
});

// Tâche 2 : Obtenir les détails d'un livre basé sur ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  
  if (book) {
    res.send(JSON.stringify(book, null, 4));
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Tâche 11 : Obtenir un livre par ISBN avec Promise
public_users.get('/isbn-promise/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  
  const getBookPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      const book = books[isbn];
      if (book) {
        resolve(book);
      } else {
        reject("Book not found");
      }
    }, 600);
  });

  getBookPromise
    .then(data => res.send(JSON.stringify(data, null, 4)))
    .catch(err => res.status(404).json({ message: err }));
});

// Tâche 3 : Obtenir les livres par auteur
public_users.get('/author/:author', function (req, res) {
  const author = req.params.author;
  const booksByAuthor = [];
  
  for (let isbn in books) {
    if (books[isbn].author === author) {
      booksByAuthor.push({ isbn: isbn, ...books[isbn] });
    }
  }
  
  if (booksByAuthor.length > 0) {
    res.send(JSON.stringify(booksByAuthor, null, 4));
  } else {
    res.status(404).json({ message: "No books found by this author" });
  }
});

// Tâche 12 : Obtenir les livres par auteur avec Async/Await
public_users.get('/author-async/:author', async function (req, res) {
  const author = req.params.author;
  
  try {
    const getBooksByAuthor = () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const booksByAuthor = [];
          for (let isbn in books) {
            if (books[isbn].author === author) {
              booksByAuthor.push({ isbn: isbn, ...books[isbn] });
            }
          }
          if (booksByAuthor.length > 0) {
            resolve(booksByAuthor);
          } else {
            reject("No books found by this author");
          }
        }, 600);
      });
    };
    
    const result = await getBooksByAuthor();
    res.send(JSON.stringify(result, null, 4));
  } catch (error) {
    res.status(404).json({ message: error });
  }
});

// Tâche 4 : Obtenir les livres par titre
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title;
  const booksByTitle = [];
  
  for (let isbn in books) {
    if (books[isbn].title === title) {
      booksByTitle.push({ isbn: isbn, ...books[isbn] });
    }
  }
  
  if (booksByTitle.length > 0) {
    res.send(JSON.stringify(booksByTitle, null, 4));
  } else {
    res.status(404).json({ message: "No books found with this title" });
  }
});

// Tâche 13 : Obtenir les livres par titre avec Async/Await
public_users.get('/title-async/:title', async function (req, res) {
  const title = req.params.title;
  
  try {
    const getBooksByTitle = () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const booksByTitle = [];
          for (let isbn in books) {
            if (books[isbn].title === title) {
              booksByTitle.push({ isbn: isbn, ...books[isbn] });
            }
          }
          if (booksByTitle.length > 0) {
            resolve(booksByTitle);
          } else {
            reject("No books found with this title");
          }
        }, 600);
      });
    };
    
    const result = await getBooksByTitle();
    res.send(JSON.stringify(result, null, 4));
  } catch (error) {
    res.status(404).json({ message: error });
  }
});

// Tâche 5 : Obtenir les critiques d'un livre
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  
  if (book) {
    res.send(JSON.stringify(book.reviews, null, 4));
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

module.exports.general = public_users;