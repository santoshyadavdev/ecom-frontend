# ecom-frontend

Angular SPA for the ecom polyrepo app.

## Stack
- Angular 17 (standalone components)
- Signals for state management
- JWT HTTP interceptor

## Pages
| Route | Description |
|-------|-------------|
| / | Home |
| /products | Product listing with search & pagination |
| /products/:id | Product detail + add to cart |
| /cart | Cart management |
| /checkout | Shipping form + place order |
| /orders | Order history + cancel |
| /login | Login |
| /register | Register |

## Setup
```bash
npm install
npm start
```

Requires `ecom-api` running on port 3000.
