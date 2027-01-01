# trash-tauri-template

A weird Tauri template.

---

## What is this?

This is a Tauri template with a slightly weird structure:

```
/frontend    → your actual app (React, etc.)
/src-tauri   → Rust backend (Tauri)
/package.json → root scripts
```

Yes, the frontend is separated.

---

## Why is it like this?

So you can:

- Run the frontend as a normal web app
- Or wrap it with Tauri for a desktop build

Basically:

> Build once, decide later if it becomes a desktop app.

---

## Installation

### Install Node dependencies (frontend and root):

```bash
npm i
cd frontend
npm i
```

---

## How to use

### Run as desktop app

```bash
npm run tauri
```

### Build desktop app

```bash
npm run tauri:build
```

---

## How to make it just a web app

If you don’t want Tauri:

- Ignore `/src-tauri`
- Remove Tauri-related dependencies
- Treat `/frontend` like a normal web project

> ⚠️ Note: `/src-tauri` cannot just be renamed to `/backend`.  
> Tauri code is written in Rust and communicates with your frontend differently than a typical web backend.

---

## Optional: Making it a web app monorepo

If you want a more standard structure:

- Keep `/frontend` as your React app
- Create a new `/backend` folder (Node.js, Express, ElysiaJS etc.)
- Adjust frontend API calls to use HTTP
- Remove `/src-tauri` if you don’t need desktop functionality

---

## Notes

- This is **not** the default Tauri structure
- Some setup might feel weird
- But it gives you flexibility
