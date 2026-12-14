import { Link, useParams } from 'react-router'
import { useLanguage } from './language.ts'
import { findDish, formatPrice } from './menu.ts'
import { NotFoundPage } from './NotFoundPage.tsx'
import { OrderButton } from './OrderButton.tsx'

export function DishPage() {
  const { slug = '' } = useParams()
  const language = useLanguage()
  const dish = findDish(slug)

  if (!dish) {
    return (
      <NotFoundPage
        title="Dish not found"
        message="There's no Dish at this address on our Menu."
      />
    )
  }

  return (
    <main className="dish-page">
      <Link className="dish-page__back" to="/">
        <span aria-hidden="true">←</span> Back to Menu
      </Link>
      <article className="dish-page__dish">
        <img
          className="dish-page__photo"
          src={dish.photoUrl}
          alt={dish.name[language]}
        />
        <div className="dish-page__details">
          <h1 className="dish-page__name">{dish.name[language]}</h1>
          <p className="dish-page__price">
            {formatPrice(dish.priceInCents, language)}
          </p>
          <p className="dish-page__description">{dish.description}</p>
          {/* Moving between Dishes keeps this page mounted, so the key gives
              each Dish a fresh Order button instead of a carried-over confirmation. */}
          <OrderButton key={dish.slug} dish={dish} />
        </div>
      </article>
    </main>
  )
}
