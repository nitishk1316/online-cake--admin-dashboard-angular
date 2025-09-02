# Online Cake — Admin Dashboard

An Angular single-page **Admin Dashboard** for managing the Aarivs Cake e‑commerce platform: catalog, orders, customers, coupons, delivery, content, and analytics — powered by the Online Cake API (NestJS + MongoDB).

> Live demos (same stack):
> - **Admin Dashboard:** https://cake-dashboard.aarivs.com
> - **User Website:** https://cake-web.aarivs.com
> - **API Swagger:** https://cake-api.aarivs.com/swagger
> *(Demo links are for reference; configure your own environments as needed.)*

---

## ✨ Admin Features

- **Authentication & RBAC**
  - Email/password login, JWT, refresh handling
  - Roles/permissions (e.g., `ADMIN`, `MANAGER`, `STAFF`)
  - Route guards & HTTP interceptors

- **Dashboard & Analytics**
  - KPIs: revenue, orders, AOV, conversion (as provided by API)
  - Time‑series charts, top products/categories

- **Catalog Management**
  - **Categories**, **Flavours**, **Occasions** (CRUD, slug, SEO fields)
  - **Products** (CRUD): images, price, stock, variants (size/weight), tags, relations
  - **Inventory**: stock updates, low‑stock alerts

- **Orders**
  - List/search/sort/pagination
  - Order detail (items, user, address, payment, timeline)
  - Status transitions (e.g., Pending → Confirmed → Shipped → Delivered → Cancelled)
  - CSV export (where available)

- **Customers**
  - Search, view profile & order history
  - Activate/deactivate, basic edits

- **Coupons & Promotions**
  - Code, type, discount value, min cart, start/end, usage limits

- **Delivery & Slots**
  - Zones/coverage, delivery slots, cut‑off times

- **CMS & Settings**
  - Static pages (About, Privacy, Terms, etc.)
  - Store info, logo/upload, payment/shipping toggles

- **Notifications (Admin)**
  - Notification log & preferences (email/SMS/push if API supports)

- **Quality‑of‑Life**
  - Global search, toasts, confirmation dialogs
  - Pagination + server‑side filtering
  - i18n‑ready, responsive UI

> Exact feature availability may vary by branch; see issues/commits for progress.

---

## 🧱 Tech Stack

- **Angular** (v16+), **TypeScript**, **SCSS**
- **Angular Material** (or your chosen UI kit)
- **Charts**: Chart.js / ngx‑charts (configurable)
- **i18n**: ngx-translate (optional)
---

## 🔌 Backend API

This dashboard is a client for the **Online Cake API (NestJS + MongoDB)**.
API repository: `online-cake--api-nestjs-mongodb-rest` (see its README for endpoints and Swagger).

Default local API: `http://localhost:3000`
Demo Swagger: `https://cake-api.aarivs.com/swagger`

> Ensure **CORS** allows your dashboard origin(s).

---

## 🚀 Getting Started

### 1) Prerequisites
- **Node.js LTS** (v16+ recommended)
- **npm** (bundled with Node)
- **Angular CLI** (optional for `ng`):
  ```bash
  npm i -g @angular/cli
  ```

### 2) Install dependencies
```bash
npm install
```

### 3) Configure environments

Create or update the Angular environment files:

`src/environments/environment.ts`
```ts
export const environment = {
  production: false,
  API_URL: 'http://localhost:3000',
	MAP_KEY: ''
};
```

`src/environments/environment.prod.ts`
```ts
export const environment = {
  production: true,
  API_URL: 'http://localhost:3000',
	MAP_KEY: ''
};
```

> If you use an image CDN (e.g., ImageKit), configure public keys/base URLs in environments and secure server‑side signing on the API.

### 4) Run (dev)
```bash
npm run start
# or
ng serve --open
```
Open `http://localhost:4200/` and log in with an admin user from your API.

---

## 🔑 Authentication & Security

- JWT stored client‑side (e.g., `localStorage`); use **HTTPS** in production
- Auth interceptor attaches tokens; refresh flow if implemented
- Role‑based route guards restrict admin‑only areas
- Avoid exposing sensitive/internal fields in UI
- Configure **CSP** and restrict third‑party origins where possible

---

## 📦 Build & Deploy

### Build
```bash
ng build --configuration production
# or
npm run build
```
Artifacts output to `dist/<project-name>`.

---

## 📄 License

MIT — free to use and adapt.
