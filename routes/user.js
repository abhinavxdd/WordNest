const { Router } = require("express");
const router = Router();
const User = require("../models/user");

router.get("/signin", (req, res) => {
  return res.render("signin");
});

router.get("/signup", (req, res) => {
  return res.render("signup");
});

router.post("/signin", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.matchPassword(email, password);
  console.log("User", user);
  res.render("signin");
});

router.post("/signup", async (req, res) => {
  const { fullName, email, password, salt } = req.body;
  await User.create({
    fullName,
    email,
    password,
    salt,
  });
  return res.redirect("/");
});

module.exports = router;
