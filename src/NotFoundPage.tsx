import { Link } from 'react-router'

// Every wrong address ends here instead of on a blank page, with a way back to
// the Menu: an unknown Dish slug and any address the site doesn't serve.
export function NotFoundPage({
  title,
  message,
}: {
  title: string
  message: string
}) {
  return (
    <main className="not-found">
      <h1 className="not-found__title">{title}</h1>
      <p className="not-found__message">{message}</p>
      <Link className="not-found__link" to="/">
        <span aria-hidden="true">←</span> Back to Menu
      </Link>
    </main>
  )
}
