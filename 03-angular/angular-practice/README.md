# Angular Practice

A collection of small Angular examples focused on standalone components, routing, forms, HTTP services, signals, and RxJS.

## Run locally

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200) to browse the employee pages.

## Employee routes

| Route | Page |
| --- | --- |
| `/employees` | Employee list |
| `/employees/search` | Employee search |
| `/employees/:id` | Employee details |
| `/employees/:id/edit` | Employee edit form |

Employee list, details, and edit pages are standalone components lazy-loaded by the router. There is one employee edit route, protected by the unsaved-changes guard.

## Examples

- **Employee search and edit** — reactive search, HTTP data access, reactive forms, and an unsaved-changes route guard.
- **RxJS practice** — observable basics, operators, deferred loading, and list tracking.
- **Signals** — signal state, computed values, and effects.
- **User management** — a shared service that publishes username updates to components.

The employee search uses the public [DummyJSON users API](https://dummyjson.com/docs/users). The edit form uses JSONPlaceholder as a demo save endpoint; it does not persist changes.

## Project layout

```text
src/app/
├── core/
│   └── guards/
├── features/
│   ├── employees/
│   │   ├── data-access/
│   │   ├── layout/
│   │   └── pages/
│   │       ├── employee-details/
│   │       ├── employee-edit/
│   │       ├── employee-list/
│   │       └── employee-search/
│   ├── rxjs-practice/
│   ├── signals/
│   └── user-management/
├── app.config.ts
├── app.routes.ts
└── app.ts
```

## Checks

```bash
npm run build
npm test -- --watch=false
```
