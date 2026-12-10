export type CategoryType = {
  id: number,
  name: string,
  icon: string,
  image_url: string | null,
  description: string | null
}

export type DishType = {
  id: number,
  category_id: number,
  name: string,
  price: number,
  in_stock: number,
  description: string | null
  image_url: string | null
}