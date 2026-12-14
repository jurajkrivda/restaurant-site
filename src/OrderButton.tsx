import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './language.ts'
import type { Dish } from './menu.ts'

// Orders are mocked (docs/adr/0001-orders-are-mocked.md): clicking Order only
// swaps the button for a confirmation. Nothing is stored or sent.
export function OrderButton({ dish }: { dish: Dish }) {
  const language = useLanguage()
  const [isOrdered, setIsOrdered] = useState(false)
  const confirmationRef = useRef<HTMLParagraphElement>(null)

  // The clicked button disappears, so focus moves to the confirmation: keyboard
  // users keep their place and screen readers read it out.
  useEffect(() => {
    if (isOrdered) confirmationRef.current?.focus()
  }, [isOrdered])

  if (isOrdered) {
    return (
      <p
        className="order-confirmation"
        role="status"
        tabIndex={-1}
        ref={confirmationRef}
      >
        Your {dish.name[language]} is on its way!
      </p>
    )
  }

  return (
    <button
      className="order-button"
      type="button"
      onClick={() => setIsOrdered(true)}
    >
      Order
    </button>
  )
}
