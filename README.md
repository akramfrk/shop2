# Morrow Web Storefront

The web package is the browser storefront for Morrow. It renders the catalog, product details, shopping bag, sign-in, profile and order history. Product, account and order data comes from the Express API; the browser does not use a mock JSON server.

## Stack

- React 19 and TypeScript, bundled by Vite
- React Router for page navigation
- TanStack Query for API-backed server state and cache invalidation
- Zustand with browser persistence for the shopping bag
- Axios for REST requests
- Better Auth React client for email/password and Google OAuth
- Tailwind CSS and the shared Morrow theme in `src/global.css`

## Run locally

```sh
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Start the API first; see [`../backend/README.md`](../backend/README.md). Vite serves the app at `http://localhost:5173` by default. Set the API base URL in `.env.local`:

```env
VITE_API_URL=http://localhost:3000/api
```

For a deployed API, set `VITE_API_URL` to its HTTPS `/api` base before building. Vite exposes `VITE_` variables to browser code, so never put secrets in this file.

## Pages and routes

| Route          | Page               | Main data                                                          |
| -------------- | ------------------ | ------------------------------------------------------------------ |
| `/`            | Home               | Storefront configuration, product list, categories and collections |
| `/product/:id` | Product detail     | Product and available stock; gallery supports multiple photos      |
| `/cart`        | Shopping bag       | Zustand-persisted items, quantity and checkout                     |
| `/login`       | Sign in / register | Better Auth email/password and Google sign-in                      |
| `/profile`     | Profile            | Current Better Auth profile and avatar                             |
| `/orders`      | Order history      | Authenticated user’s orders                                        |

Routes and product path construction are centralized in `src/routes.ts`. Page components are in `src/pages/`; shared navigation, footer, product card and avatar components are in `src/components/`.

## Data and state flow

The API modules in `src/api/` contain one function group per resource. React Query hooks in `src/hooks/` call those functions and own loading, error, caching and invalidation behavior. The persisted Zustand store in `src/store/cart.ts` holds only client-side bag state; the backend remains authoritative for price, product existence and stock when an order is placed.

| Concern                              | Owner                                        |
| ------------------------------------ | -------------------------------------------- |
| Product catalog and product details  | `GET /api/products`, `GET /api/products/:id` |
| Brand content and storefront copy    | `GET /api/storefront`                        |
| Current profile                      | `GET /api/account`                           |
| User order history                   | `GET /api/orders`                            |
| Order creation and stock reservation | `POST /api/orders`                           |
| Shopping bag between browser visits  | Zustand persistence in browser storage       |
| Authentication session               | Better Auth session cookie                   |

Axios uses `VITE_API_URL`, sends credentials, and allows a request window of up to 60 seconds for transient GET failures while the Render API wakes. It retries a failed GET after timeouts, network failures or server errors; non-GET operations are not automatically replayed.

## Authentication and Google OAuth

`src/auth.ts` creates the Better Auth client from the API host (the `/api` suffix is removed). The Axios client uses `withCredentials: true`, so authenticated account and order requests send the session cookie.

For Google OAuth, register the backend callback in the Google OAuth **Web application** client, not the frontend URL:

```text
http://localhost:3000/api/auth/callback/google
https://YOUR-API-HOST/api/auth/callback/google
```

Set the matching backend `BETTER_AUTH_URL`; the frontend’s `callbackURL` sends the user back to `/profile` after the backend finishes the provider flow. The backend README covers all OAuth environment settings.

## Build and formatting

```sh
npm run build
npm run preview
npm run format
npm run format:check
```

`npm run preview` builds first, then serves the production bundle at Vite’s preview URL. Formatting uses the repository Prettier configuration and ignores generated output and lockfiles.

## Source map

```text
src/
  api/          Axios functions for account, orders, products and storefront
  components/   Navbar, footer, product card and user avatar
  hooks/        React Query queries and mutations
  pages/        Route-level screens
  store/        Persisted Zustand shopping bag
  config/       Required API base URL
  global.css    Tailwind import, theme tokens and shared component styles
```
