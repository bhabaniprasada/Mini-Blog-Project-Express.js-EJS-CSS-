import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// storing posts in memory
let posts = [];

app.get("/", (req, res) => {
  res.render("index.ejs", { posts });
});

app.post("/create-post", (req, res) => {
  const { title, content } = req.body;
  posts.push({ id: posts.length + 1, title, content });
  res.redirect("/");
});

app.post("/delete-post/:id", (req, res) => {
  const id = Number(req.params.id);
  posts = posts.filter((post) => post.id !== id);
  res.redirect("/");
});

app.get("/edit-post/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((post) => post.id === id);
  res.render("edit.ejs", { post });
});

app.post("/edit-post/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((post) => post.id === id);

  post.title = req.body.title;
  post.content = req.body.content;

  res.redirect("/");
});

app.get("/post/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((post) => post.id === id);
  res.render("single-post.ejs", { post });
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
