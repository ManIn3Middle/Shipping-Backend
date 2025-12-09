const fs = require("fs/promises");
const path = require("path");

const users = require("../../users.json");
const orders = require("../../orders.json");
const products = require("../../products.json");
const customers = require("../../customers.json");
const { formatter } = require("../utils/formatter");

const ordersPath = `${path.join(__dirname, "../../orders.json")}`;

const getOrders = () => {
  return orders.flatMap(formatter);
};

const save = async (order) => {
  const orderData = [...orders, order];

  try {
    const stringifiedData = JSON.stringify(orderData, null, 2);
    await fs.writeFile(ordersPath, stringifiedData);
  } catch (e) {
    console.error("Saving failed", e);
    throw e;
  }
};

const searchOrders = ({ productId, buyer, shippingTarget }) => {
  let results = getOrders();

  if (productId)
    results = results.filter((o) => o.productId === parseInt(productId));
  // TODO: should be finished

  return results;
};

module.exports = {
  users,
  orders,
  products,
  customers,
  getOrders,
  save,
};
