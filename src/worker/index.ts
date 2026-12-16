import { Hono } from "hono";
const app = new Hono<{ Bindings: Env }>();

// //Add a category
// app.post("/api/add-category", async (c)=> {
//   const {name, icon} = await c.req.json<{name:string, icon:string}>()
//   await c.env.DB.prepare(`INSERT INTO categories (name, icon) VALUES (?,?)`).bind(name, icon).run()
//   return c.json({ok: true})
// })

// //Add a dish 
// app.post("/api/add-dish", async (c)=> {
//   const {name, image_url, category_id, price} = await c.req.json<{name:string, image_url:string, category_id:number, price:number}>()
//   await c.env.DB.prepare(`INSERT INTO dishes (name, image_url, category_id, price) VALUES (?,?i) V, ?, ?)`).bind(name, image_url, category_id, price).run()
//   return c.json({ok: true})
// })

//Get all the categories
app.get("/api/categories", async (c)=> {
  const results = await c.env.DB.prepare("SELECT * FROM categories").all()
  return c.json(results)
})

//Get all the dishes
app.get("/api/dishes", async (c)=> {
  const results = await c.env.DB.prepare("SELECT * FROM dishes").all()
  return c.json(results)
})

//Get a single categories name by ID
app.get("/api/categories/:id/name", async (c)=> {
  const category = await c.env.DB.prepare("SELECT name FROM categories WHERE id = ?")
    .bind(Number(c.req.param("id")))
    .first()
  return c.json({category})
})

//get dishes by ID
app.get("/api/dishinfo/:id", async (c)=> {
  const dish = await c.env.DB.prepare("SELECT * FROM dishes WHERE id = ?")
    .bind(Number(c.req.param("id")))
    .first()
  return c.json({dish})
})

//Get how many dishes there are in total
app.get("/api/dish-count", async (c)=> {
  const number = await c.env.DB.prepare("SELECT COUNT(*) AS items FROM dishes")
    .first<{items: number}>()
  return c.json({number})
})

const VAT = 1200

//Vefify the prices using the IDs, and get the total price of several dishes
const verifyDishPrices = async(db:D1Database, dishes:{dishId:number, quantity:number}[]) => {
  if (!dishes.every(d=> Number.isInteger(d.quantity) && d.quantity >= 1 && d.quantity <= 50)) return null
  const dishLength = dishes.map(()=> "?").join(",")
  const { results } = await db.prepare(`SELECT id, name, price FROM dishes WHERE in_stock = 1 AND id IN (${dishLength})`)
                        .bind(...dishes.map(i=>i.dishId))
                        .all<{id: number, name:string, price:number}>()

  const lines = []
  for (const dish of dishes) {
    const match = results.find(j=> j.id === dish.dishId)
    if (!match) return null
    const addedTotal = match.price * dish.quantity
    lines.push({
      name: match.name,
      quantity: dish.quantity,
      unit_price: match.price,
      tax_rate: VAT,
      total_amount: addedTotal,
      total_tax_amount: addedTotal - Math.round(addedTotal * 10000 / (10000 + VAT))
    })
  }
  return lines
}

//Get the total cost of an aray of dishes, and quantities
app.post("/api/dishcost/", async (c)=> {
  const dishes = await c.req.json<{dishId:number, quantity:number}[]>().catch(()=> null)
  if(!dishes) return c.json({ error: "No dishes" }, 400)
  const lines = await verifyDishPrices(c.env.DB, dishes)
  if (!lines) return c.json({ error: "A dish is unavailable" }, 400)
  return c.json({ total: lines.reduce((sum, l) => sum + l.total_amount, 0) })
})

app.get("/api/categories/:id/dishes", async (c)=> {
  const {results} = await c.env.DB.prepare("SELECT * FROM dishes WHERE category_id = ?")
    .bind(Number(c.req.param("id")))
    .all()
  return c.json({results})
})

app.post("/api/klarna/checkout", async (c)=> {
  const auth = `Basic ${btoa(`${c.env.KLARNA_KEY_ID}:${c.env.KLARNA_API_PASSWORD}`)}`
  const dishes = await c.req.json<{dishId:number, quantity:number}[]>().catch(()=> null)
  if(!dishes) return c.json({ error: "No dishes" }, 400)
  const lines = await verifyDishPrices(c.env.DB, dishes)
  if(!lines) return c.json({ error: "A dish is unavailable" }, 400)
  const orderTotal = lines.reduce((sum, e)=> sum + e.total_amount, 0)
  const totalOrderTax = lines.reduce((sum, e)=> sum + e.total_tax_amount, 0)
  const res = await fetch("https://api.playground.klarna.com/payments/v1/sessions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: auth,
    },
    body: JSON.stringify({
      purchase_country: "SE",
      purchase_currency: "SEK",
      locale: "sv-SE",
      intent: "buy",
      order_amount: orderTotal,
      order_tax_amount: totalOrderTax,
      order_lines: lines
    })
  })
  if(!res.ok){
    console.log("Klarna error", await res.text())
    return c.json({error: "Error from Klarna"}, 502)
  }
  const session = await res.json<{ session_id: string}>()
  const origin = new URL(c.req.url).origin
  const hppRes = await fetch("https://api.playground.klarna.com/hpp/v1/sessions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: auth,
    },
    body: JSON.stringify({
      payment_session_url: `https://api.playground.klarna.com/payments/v1/sessions/${session.session_id}`,
        merchant_urls: {
          success: `${origin}/order/success?sid={{session_id}}`,
          cancel: `${origin}/`,
          back: `${origin}/`,
          failure: `${origin}/order/failed`,
          error: `${origin}/order/failed`,
        },
        options: { place_order_mode: "CAPTURE_ORDER" }
    })
  })
  if (!hppRes.ok) {
    console.log("Klarna HPP error", hppRes.status, await hppRes.text())
    return c.json({ error: "Error from Klarna" }, 502)
  }
  const hpp = await hppRes.json<{ redirect_url: string }>()
  return c.json({ redirect_url: hpp.redirect_url })
})

app.get("/api/klarna/status/:sid", async (c) => {
  const auth = `Basic ${btoa(`${c.env.KLARNA_KEY_ID}:${c.env.KLARNA_API_PASSWORD}`)}`
  const res = await fetch(`https://api.playground.klarna.com/hpp/v1/sessions/${encodeURIComponent(c.req.param("sid"))}`, {
    headers: { Authorization: auth },
  })
  const body = await res.text()
  console.log("HPP: ", res.status, body)
  if (!res.ok) return c.json({ error: "Could not check payment" }, 502)
  return c.json(JSON.parse(body))
})

export default app;
