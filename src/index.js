const express = require("express");
const cookieParser = require("cookie-parser");
const { errorHandler } = require("./middleware/errorHandler");

const { routes } = require("./routes");
const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(routes);

app.use(errorHandler);

app.listen(8080, () => console.log("Server running on http://localhost:8080"));
