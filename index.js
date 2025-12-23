const path = require("path");
const express = require("express");
const app = express();
const userRoutes = require("./routes/user");
const mongoose = require("mongoose");

const PORT = 3000;

mongoose
  .connect("mongodb://127.0.0.1:27017/WordNest")
  .then(() => console.log("MongoDB connected!"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.render("home");
});

app.use("/user", userRoutes);

app.listen(PORT, () => {
  console.log(`Listening on PORT ${PORT}`);
});
