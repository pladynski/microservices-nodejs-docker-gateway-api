const express = require('express');

const app = express();
const port = 3007;

const {
  ORDERS_API_URL,
  PRODUCTS_API_URL,
} = require('./URLs');

const orders = require('@graft/npm-orders');
const products = require('@graft/npm-products');

orders.GraftConfig.host = ORDERS_API_URL;
orders.GraftConfig.stateless = true;
products.GraftConfig.host = PRODUCTS_API_URL;
products.GraftConfig.stateless = true;

app.get('/', (req, res) => res.send('Hello Gateway API'));
app.get('/orders', async (req, res, next) => {
  try {
    res.send(await orders.OrdersService.getOrders());
  } catch (err) {
    next(err);
  }
});
app.get('/products', async (req, res, next) => {
  try {
    res.send(await products.ProductsService.getProducts());
  } catch (err) {
    next(err);
  }
});

app.listen(port, () => console.log(`Example app listening on port ${port}!`));
