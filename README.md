## Graftcode version

This fork replaces the HTTP proxying between the API gateway and the two backend services with [Graftcode](https://www.graftcode.com). The three processes remain separate: the Express API gateway on port 3007 calls the orders service on port 3005 and the products service on port 3006.

### What changed

- `orders/index.js` and `products/index.js`: each Express route is now a public static method (`OrdersService.getOrders()` and `ProductsService.getProducts()`) returning the same text. Express was removed from both backends, which run under Graftcode Gateway (`gg` 1.5.1).
- `api-gateway/index.js` and `api-gateway/URLs.js`: the gateway calls the Graftcode-generated packages `@graft/npm-orders@1.0.0` and `@graft/npm-products@1.0.0` over WebSockets. The gateway still serves its browser-facing HTTP routes. The proxy dependencies were removed, including the previously unused `express-http-proxy`.
- `orders/Dockerfile`, `products/Dockerfile` and both Compose files install and expose Graftcode Gateway. The database services in the Compose files are unchanged; as in the original code, the service handlers do not query those databases.

### Diff from upstream (5ed0ec7..9e979f2)

Measured with `git diff --numstat 5ed0ec7..9e979f2`.

| Scope | Files | Lines removed | Lines added |
| --- | ---: | ---: | ---: |
| Caller: api-gateway/index.js, api-gateway/URLs.js | 2 | 19 | 23 |
| Backends: orders/index.js, products/index.js | 2 | 8 | 18 |
| Dependency manifests: package.json files | 3 | 15 | 7 |
| Docker, Docker Compose and ignore files | 7 | 9 | 24 |
| Lockfiles: package-lock.json files | 3 | 2367 | 87 |
| Total before this README section | 17 | 2418 | 159 |

Excluding lockfiles: 14 files, 51 lines removed and 72 lines added.

### How to run

Requirements: Node.js (tested with 24.24.0) and Graftcode Gateway `gg` ([installation](https://github.com/grft-dev/graftcode-quick-start-guide)).

```bash
git clone https://github.com/pladynski/microservices-nodejs-docker-gateway-api.git
cd microservices-nodejs-docker-gateway-api
(cd api-gateway && npm ci)
```

Start each service in a separate terminal from the repository root:

```bash
(cd orders && npm start)       # gg, port 3005
(cd products && npm start)     # gg, port 3006
(cd api-gateway && npm start)  # Express gateway, port 3007
```

Then open http://localhost:3007/orders and http://localhost:3007/products.

The Graft packages are recorded in `api-gateway/package-lock.json`. To regenerate them, run the `npm install --registry ...` command returned by `curl http://localhost:3005/npm` or `curl http://localhost:3006/npm` inside `api-gateway`.

Docker Compose is still available through the commands below, but the updated Docker configuration was not tested.

### Links

- [Graftcode](https://www.graftcode.com)
- [Graftcode documentation](https://docs.graftcode.com)
- [REST vs. Graftcode](https://www.graftcode.com/compare/rest)
- [Expose a JavaScript backend](https://github.com/grft-dev/graftcode-quick-start-guide/blob/main/2-expose-backend/javascript.md)
- [Connect JavaScript microservices](https://github.com/grft-dev/graftcode-quick-start-guide/blob/main/3-connect-microservices/javascript.md)

---

# How to run the microservices throgh API Gateway

## products microservice with MySQL

```
cd /products
docker-compose up
```

## orders microservice with MongoDB

```
cd /orders
docker-compose up
```

## API Gateway Pattern Architecture

```
cd /api-gateway
npm start
```

## Using API Gateway on browser

```
http://localhost:3007/orders
http://localhost:3007/products
```
