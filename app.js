const path = require("path");
const ejsMate = require("ejs-mate");
const express = require("express");
const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.engine("ejs", ejsMate);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "frontend"));
app.get("/home", (req, res) => {
  res.render("main");
});
app.get("/upload", (req, res) => {
  res.render("upload");
});
app.get("/patient-context", (req, res) => {
  res.render("patient-context");
});
app.listen(8080, () => {
  console.log("server listening to port 8080");
});
