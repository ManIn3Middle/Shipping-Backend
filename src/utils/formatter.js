const products = require("../../products.json");
const customers = require("../../customers.json");

const formatter = (order) => {
  const { buyer, items, shippingDate, shippingTime } = order;
  const customer = customers.find((c) => c.name === buyer);
  const shippingTarget = new Date(`${shippingDate} ${shippingTime}`).getTime();

  return items.map((item) => {
    const product = products.find((p) => p.name === item.item);
    return {
      buyer,
      productId: product.productId,
      quantity: item.quantity,
      shippingAddress: customer.address,
      shippingTarget,
    };
  });
};

const orderFormatter = (order) => {
  if (Array.isArray(order.item)) {
    const items = order.item.map((name, i) => ({
      item: name,
      quantity: Number(order.quantity[i]),
    }));

    return {
      buyer: order.buyer,
      items,
      orderDate: order.orderDate,
      orderTime: order.orderTime,
      shippingDate: order.shippingDate,
      shippingTime: order.shippingTime,
      saleRoute: order.saleRoute,
    };
  } else {
    return {
      buyer: order.buyer,
      items: [{ item: order.item, quantity: Number(order.quantity) }],
      orderDate: order.orderDate,
      orderTime: order.orderTime,
      shippingDate: order.shippingDate,
      shippingTime: order.shippingTime,
      saleRoute: order.saleRoute,
    };
  }
};

module.exports = { formatter, orderFormatter };
