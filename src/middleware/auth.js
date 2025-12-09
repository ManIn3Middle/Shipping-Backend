const auth = {
  checkSession: (req, res, next) => {
    const { auth } = req.cookies;

    if (!auth) {
      return res.redirect("/login");
    }

    next();
  },
};

module.exports = { auth };
