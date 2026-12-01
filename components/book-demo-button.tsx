import type { CSSProperties, MouseEventHandler, ReactNode } from "react"
import { T } from "./t"
import "./book-demo-button.css"

export function BookDemoButton({
  href,
  className,
  onClick,
  mag,
  label,
  size,
  style,
  dataRv,
  target,
}: {
  href: string
  className?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  mag?: boolean
  label?: ReactNode
  size?: "xl"
  style?: CSSProperties
  dataRv?: string
  target?: string
}) {
  const cls = ["book-demo", size === "xl" ? "book-demo-xl" : "", className ?? ""].filter(Boolean).join(" ")
  return (
    <a
      className={cls}
      href={href}
      onClick={onClick}
      target={target}
      rel={target ? "noopener" : undefined}
      data-mag={mag ? "" : undefined}
      data-rv={dataRv}
      style={style}
    >
      <span className="book-demo-in">{label ?? <T s="Book a demo" />}</span>
      <span className="book-demo-arrow" aria-hidden="true">
        →
      </span>
    </a>
  )
}
