import { useParams } from 'react-router'
import { BackToMenuLink } from './BackToMenuLink.tsx'
import { pathIn, useLanguage } from './language.ts'
import { LanguageSwitch } from './LanguageSwitch.tsx'
import { dishPath, findDish, formatPrice } from './menu.ts'
import { NotFoundPage } from './NotFoundPage.tsx'
import { OrderButton } from './OrderButton.tsx'

export function DishPage() {
  const { slug = '' } = useParams()
  const language = useLanguage()
  const dish = findDish(slug)

  if (!dish) return <NotFoundPage missing="dish" />

  const name = dish.name[language]

  return (
    <>
      <LanguageSwitch path={dishPath(dish)} />
      <main className="dish-page">
        <BackToMenuLink className="dish-page__back" />
        <article className="dish-page__dish">
          <img className="dish-page__photo" src={dish.photoUrl} alt={name} />
          <div className="dish-page__details">
            <h1 className="dish-page__name">{name}</h1>
            <p className="dish-page__price">
              {formatPrice(dish.priceInCents, language)}
            </p>
            <p className="dish-page__description">
              {dish.description[language]}
            </p>
            {/* Moving to another Dish or switching language keeps this page
                mounted, so keying by the page's address gives each one a fresh
                Order button, as a reload would, instead of a carried-over
                confirmation. */}
            <OrderButton key={pathIn(language, dishPath(dish))} dish={dish} />
          </div>
        </article>
      </main>
    </>
  )
}
