import type { MouseEventHandler } from "react"
import { T } from "./t"
import "./book-demo-button.css"

export function BookDemoButton({
  href,
  className,
  onClick,
  mag,
}: {
  href: string
  className?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  mag?: boolean
}) {
  return (
    <a
      className={`book-demo${className ? ` ${className}` : ""}`}
      href={href}
      onClick={onClick}
      data-mag={mag ? "" : undefined}
    >
      <span className="book-demo-in">
        <T s="Book a demo" />
      </span>
      <span className="book-demo-arrow" aria-hidden="true">
        →
      </span>
    </a>
  )
}
