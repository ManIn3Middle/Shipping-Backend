const { users } = require("../services/dataService");
const path = require("path");

const authController = {
  index: (req, res) =>
    res.sendFile(`${path.join(process.cwd(), "static", "index.html")}`),

  login: (req, res) =>
    res.sendFile(`${path.join(process.cwd(), "static", "login.html")}`),

  home: (req, res) =>
    res.sendFile(`${path.join(process.cwd(), "static", "home.html")}`),

  authenticate: (req, res) => {
    const { username, password } = req.body;

    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      res.cookie("auth", username, {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
      });

      res.redirect("/home");
    } else {
      res.redirect("/login");
    }
  },
};

module.exports = { authController };
