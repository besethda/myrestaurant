import { Hono } from "hono";
const app = new Hono<{ Bindings: Env }>();

app.get("/api/", (c) => c.json({ name: "Cloudflare" }));

//Add a category
app.post("/api/add-category", async (c)=> {
  const {name, icon} = await c.req.json<{name:string, icon:string}>()
  await c.env.DB.prepare(`INSERT INTO categories (name, icon) VALUES (?,?)`).bind(name, icon).run()
  return c.json({ok: true})
})

//Add a dish 
app.post("/api/add-dish", async (c)=> {
  const {name, image_url, category_id, price} = await c.req.json<{name:string, image_url:string, category_id:number, price:number}>()
  await c.env.DB.prepare(`INSERT INTO dishes (name, image_url, category_id, price) VALUES (?,?i) V, ?, ?)`).bind(name, image_url, category_id, price).run()
  return c.json({ok: true})
})

//Get all the categories//
app.get("/api/categories", async (c)=> {
  const results = await c.env.DB.prepare("SELECT * FROM categories").all()
  return c.json(results)
})

app.get("/api/dishes", async (c)=> {
  const results = await c.env.DB.prepare("SELECT * FROM dishes").all()
  return c.json(results)
})

app.get("/api/categories/:id/name", async (c)=> {
  const category = await c.env.DB.prepare("SELECT name FROM categories WHERE id = ?")
    .bind(Number(c.req.param("id")))
    .first()
  return c.json({category})
})

app.get("/api/categories/:id/items", async (c)=> {
  const number = await c.env.DB.prepare("SELECT COUNT(*) AS items FROM dishes WHERE category_id = ?")
    .bind(Number(c.req.param("id")))
    .first<{items: number}>()
  return c.json({number})
})

app.get("/api/dish-count", async (c)=> {
  const number = await c.env.DB.prepare("SELECT COUNT(*) AS items FROM dishes")
    .first<{items: number}>()
  return c.json({number})
})

app.get("/api/dishinfo/:id", async (c)=> {
  const dish = await c.env.DB.prepare("SELECT * FROM dishes WHERE id = ?")
    .bind(Number(c.req.param("id")))
    .first()
  return c.json({dish})
})

app.get("/api/dishcost/", async (c)=> {
  const dishes = c.req.json
})

app.get("/api/categories/:id/dishes", async (c)=> {
  const {results} = await c.env.DB.prepare("SELECT * FROM dishes WHERE category_id = ?")
    .bind(Number(c.req.param("id")))
    .all()
  return c.json({results})
})

export default app;
