# React 19 Demo — Actions API & useOptimistic (Vite + TS + Tailwind)

Minimal demos to showcase **Before vs After** for the Actions API and the **useOptimistic** hook.

## Stack

- React 19
- Vite 5
- TypeScript
- Tailwind CSS 3

## Routes

- `/` — Manual form handling (pending/error/submit logic)
- `/final` — React 19: `<form action={fn}>` + `useActionState` + `useFormStatus` + `useOptimistic`

## Setup

```bash
npm install
# In one terminal, start the API mock server:
npx json-server --watch src/api/db.json --port 3000
# In another terminal, start the Vite dev server:
npm run dev
```

## API

- API is mocked via [json-server](https://github.com/typicode/json-server) using `src/api/db.json`.
