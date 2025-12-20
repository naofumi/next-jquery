"use client"
import {ReactNode, useState} from "react"

export default function AccordionToggle({children}: {children: ReactNode}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      aria-expanded={expanded}
      onClick={() => setExpanded(!expanded)}
      className="group peer bg-green-300 text-green-700 cursor-pointer rounded-t-lg
            h-8 font-bold p-2 flex flex-row justify-between items-center
            aria-[expanded=false]:rounded-b-lg hover:bg-green-200"
      title="This is the only Client Component in this page."
    >
      {children}
    </div>
  )
}
