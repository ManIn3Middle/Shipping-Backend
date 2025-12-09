const path = require("path");

const dataService = require("../services/dataService");
const { orderFormatter } = require("../utils/formatter");

const orderController = {
  show: (req, res) =>
    res.sendFile(`${path.join(process.cwd(), "static", "show.html")}`),

  showOrders: (req, res) => {
    const orders = dataService.getOrders();
    res.json(orders);
  },
  upload: (req, res) =>
    res.sendFile(`${path.join(process.cwd(), "static", "upload.html")}`),

  uploadOrder: async function (req, res) {
    const requestPayload = req.body;

    if (req.is("application/json")) {
      await dataService.save(requestPayload);

      return res.status(201).json({ message: "Created", requestPayload });
    }

    if (req.is("application/x-www-form-urlencoded")) {
      const data = orderFormatter(requestPayload);

      await dataService.save(data);

      return res.sendFile(
        `${path.join(process.cwd(), "static", "upload.html")}`
      );
    }

    res.status(415).send("Change content type");
  },

  search: (req, res) => {
    res.status(200).send("Route was not implemented");
  },

  live: (req, res) => {
    res.status(200).send("Route was not implemented");
  },
};

module.exports = { orderController };
