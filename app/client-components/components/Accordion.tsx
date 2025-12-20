import {ReactNode} from "react"

export default function Accordion({children}: { children: ReactNode}) {
  return <div className="mt-4 border border-green-300 rounded-lg">
    {children}
  </div>
}
