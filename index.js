import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

let blogPosts = [
   {
    title: "Welcome to my blog",
    content: "This is my very first post! 🚀",
    imageUrl: "/images/blogimg.jpg",
    timestamp: new Date().toLocaleString()
  },
  {
    title: "Second Article",
    content: "Here is another article just for testing the layout.",
    imageUrl: "/images/blogimage.jpg",
    timestamp: new Date().toLocaleString()
  },
  {
    title: "Third Article",
    content: "This is my very third post! 🚀",
    imageUrl: "/images/blogimg.jpg",
    timestamp: new Date().toLocaleString()
  },
  {
    title: "Fourth Article",
    content: "Here is another article just for testing the layout.",
    imageUrl: "/images/blogimage.jpg",
    timestamp: new Date().toLocaleString()
  }
];  


app.get("/", (req, res) => {
  
    res.render("index.ejs", { currentPage: "home", articles: blogPosts });
});

let postsArray = [];

app.get("/new-post", (req, res) => {
    res.render("new-post.ejs", { currentPage: "new-post", posts: postsArray || [] });
});

app.post("/submit-post", (req, res) => {
        // Παίρνουμε τα δεδομένα από τη φόρμα
  const { fName, lName, post } = req.body;

  // Αποθηκεύουμε στο array
  postsArray.push({
    fName,
    lName,
    post,
    timestamp: new Date().toLocaleString()
  });
  res.render("new-post.ejs", {currentPage: "new-post", posts: postsArray || []});
});

let quotesArray = [];

app.get("/quotes", (req, res) => {
    res.render("quotes.ejs", { currentPage: "quotes", quotes: quotesArray || []});
});

app.post("/submit-quote", (req, res) => {
    // Παίρνουμε τα δεδομένα από τη φόρμα
  const { fName, lName, quote, author } = req.body;

  // Αποθηκεύουμε στο array
  quotesArray.push({
    fName,
    lName,
    quote,
    author,
    timestamp: new Date().toLocaleString()
  });
  res.render("quotes.ejs", {currentPage: "quotes", quotes: quotesArray || []});
});

app.get("/about", (req, res) => {
    res.render("about.ejs", { currentPage: "about" });
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});