import { Link, useParams } from 'react-router'
import { findDish, formatPrice } from './menu.ts'

export function DishPage() {
  const { slug = '' } = useParams()
  const dish = findDish(slug)

  // An unknown slug gets its "Dish not found" view in ticket 04.
  if (!dish) return null

  return (
    <main className="dish-page">
      <Link className="dish-page__back" to="/">
        <span aria-hidden="true">←</span> Back to Menu
      </Link>
      <article className="dish-page__dish">
        <img className="dish-page__photo" src={dish.photoUrl} alt={dish.name} />
        <div className="dish-page__details">
          <h1 className="dish-page__name">{dish.name}</h1>
          <p className="dish-page__price">{formatPrice(dish.priceInCents)}</p>
          <p className="dish-page__description">{dish.description}</p>
        </div>
      </article>
    </main>
  )
}
