"use client"
import {ReactNode, useState} from "react"

export default function AccordionToggle({children, className}: {children: ReactNode, className?: string}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      aria-expanded={expanded}
      onClick={() => setExpanded(!expanded)}
      className={className}
      title="This is the only Client Component in this page."
    >
      {children}
    </div>
  )
}
