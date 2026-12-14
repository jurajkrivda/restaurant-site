import { Link } from 'react-router'
import { pathIn, useLanguage } from './language.ts'
import { dishPath, formatPrice, type Dish } from './menu.ts'

export function DishCard({ dish }: { dish: Dish }) {
  const language = useLanguage()
  const name = dish.name[language]

  return (
    <Link className="dish-card" to={pathIn(language, dishPath(dish))}>
      <img className="dish-card__photo" src={dish.photoUrl} alt={name} />
      <div className="dish-card__body">
        <h2 className="dish-card__name">{name}</h2>
        <p className="dish-card__price">
          {formatPrice(dish.priceInCents, language)}
        </p>
      </div>
    </Link>
  )
}
