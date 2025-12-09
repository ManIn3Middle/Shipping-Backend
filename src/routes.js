const express = require("express");
const { auth } = require("./middleware/auth");
const { orderController } = require("./controllers/orderController");
const { authController } = require("./controllers/authController");

const routes = express.Router();

routes.get("/", authController.index);

routes.get("/login", authController.login);

routes.post("/auth", authController.authenticate);

routes.get("/home", auth.checkSession, authController.home);

routes.get("/show", auth.checkSession, orderController.show);
routes.get("/showOrders", auth.checkSession, orderController.showOrders);

routes.get("/upload", auth.checkSession, orderController.upload);
routes.post("/upload", auth.checkSession, orderController.uploadOrder);

routes.get("/search", auth.checkSession, orderController.search);
routes.get("/live", auth.checkSession, orderController.live);

module.exports = { routes };
