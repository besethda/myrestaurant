import { Hono } from "hono";
const app = new Hono<{ Bindings: Env }>();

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

app.post("/api/dishcost/", async (c)=> {
  const dishes = await c.req.json<{dishId:number, quantity:number}[]>().catch(()=> null)
  if(!Array.isArray(dishes) || dishes.length === 0) return c.json({error:"invalid dishes"}, 400)
  const dishLength = dishes.map(()=> "?").join(",")
  const { results } = await c.env.DB.prepare(`SELECT id, price FROM dishes WHERE in_stock = 1 AND id IN (${dishLength})`)
                        .bind(...dishes.map(i=>i.dishId))
                        .all<{id: number, price:number}>()
  let total = 0
  for (const dish of dishes) {
    const match = results.find(j=> j.id === dish.dishId)
    if (!match) return c.json({error: "a dish is out of stock"})
    total += match.price * dish.quantity
  }
  return c.json({total})
})

app.get("/api/categories/:id/dishes", async (c)=> {
  const {results} = await c.env.DB.prepare("SELECT * FROM dishes WHERE category_id = ?")
    .bind(Number(c.req.param("id")))
    .all()
  return c.json({results})
})

export default app;
