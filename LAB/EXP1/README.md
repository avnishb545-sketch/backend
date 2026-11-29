# Experiment 01 / Content Management System (Node.js, Express, MongoDB & EJS)

**Student:** Avnish Bhatt ([@avnishb545-sketch](https://github.com/avnishb545-sketch))  
**SAP / Roll No:** 590016871  
**Navigation:** [Course Home](../../) | [Lab Experiments](../) | [Theory Coursework](../../Theory/)

## Overview
A server-side rendered Content Management System (**MyCMS**) built with **Node.js**, **Express 5**, **MongoDB** (`mongodb` driver), and **EJS** templates (`cms_lab` database, `posts` collection). Users can browse stored entries sorted newest-first, add new information via a form, and inspect individual entries by BSON `ObjectId`.

## Directory Structure
```text
EXP1/
├── app.js
├── package.json
├── public/
│   └── style.css
└── views/
    ├── index.ejs
    ├── new.ejs
    └── post.ejs
```

## Route Reference
| Method | Route | Description |
|---|---|---|
| `GET` | `/` | Fetches all posts from `cms_lab.posts` sorted by `createdAt` descending and renders `views/index.ejs` |
| `GET` | `/new` | Renders the entry creation form (`views/new.ejs`) |
| `POST` | `/posts` | Inserts `{ title, content, author, createdAt }` into MongoDB and redirects to `/` |
| `GET` | `/posts/:id` | Queries a single document by `ObjectId(req.params.id)` and renders `views/post.ejs` (404 if missing) |

## How to Run
Ensure a local MongoDB instance is running on `mongodb://127.0.0.1:27017`, then run:

```powershell
cd LAB/EXP1
npm install
node app.js
```

Open **http://localhost:3000** in your browser.
