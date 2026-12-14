import { formatPrice, type Dish } from './menu.ts'

export function DishCard({ dish }: { dish: Dish }) {
  return (
    <article className="dish-card">
      <img className="dish-card__photo" src={dish.photoUrl} alt={dish.name} />
      <div className="dish-card__body">
        <h2 className="dish-card__name">{dish.name}</h2>
        <p className="dish-card__price">{formatPrice(dish.priceInCents)}</p>
      </div>
    </article>
  )
}
