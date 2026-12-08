-- Migration number: 0001 	 2026-12-08T14:12:07.216Z
CREATE TABLE categories (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  icon TEXT NOT NULL,
  image_url TEXT
);

CREATE TABLE dishes (
  id INTEGER PRIMARY KEY,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  name TEXT NOT NULL UNIQUE,
  price INTEGER NOT NULL CHECK(price >= 0),
  in_stock INTEGER NOT NULL DEFAULT 0
);