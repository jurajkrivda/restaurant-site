import { DishCard } from './DishCard.tsx'
import { useLanguage } from './language.ts'
import { LanguageSwitch } from './LanguageSwitch.tsx'
import { menu, restaurant } from './menu.ts'

export function MenuPage() {
  const language = useLanguage()

  return (
    <>
      <LanguageSwitch path="/" />
      <header className="restaurant-header">
        <h1 className="restaurant-header__name">{restaurant.name}</h1>
        <p className="restaurant-header__tagline">
          {restaurant.tagline[language]}
        </p>
      </header>
      <main>
        <ul className="menu">
          {menu.map((dish) => (
            <li key={dish.slug}>
              <DishCard dish={dish} />
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}
