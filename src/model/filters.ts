import type { Money, Meal, Product } from "./catalogue.ts";

// A type predicate: when it returns true, product is a Meal.
export const isMeal = (product: Product): product is Meal =>
  product.type === "Meal";

export interface MealFilter {
  spicy?: boolean; // absent: either
  maxPrice?: Money; // absent: any price
}

export function mealsFor(
  products: readonly Product[],
  { spicy, maxPrice }: MealFilter = {},
): Meal[] {
  return products
    .filter(isMeal)
    .filter((m) => m.available)
    .filter((m) => spicy === undefined || m.spicy === spicy)
    .filter((m) => maxPrice === undefined || m.priceFcfa <= maxPrice);
}
