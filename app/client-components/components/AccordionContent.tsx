import {ReactNode} from "react"

export default function AccordionContent({children}: { children: ReactNode}) {
  return <div className="peer-aria-[expanded=false]:hidden
            text-gray-600
            h-32 p-2 rounded-b-lg"
  >{children}</div>
}
