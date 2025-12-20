import Link from "next/link"

type SelectedChoicesType = 'about' | 'jquery' | 'stimulus' | 'client-components'

export default function Nav({selected}: { selected: SelectedChoicesType }) {
  return (
    <nav className="mb-8 flex flex-row justify-center gap-4 items-center">
      <NavLink title="About" href="/" active={selected === 'about'}/>
      <NavLink title="with jQuery" href="/jquery" active={selected === 'jquery'}/>
      <NavLink title="with Stimulus" href="/stimulus" active={selected === 'stimulus'}/>
      <NavLink title="with Client Components" href="/client-components" active={selected === 'client-components'}/>
    </nav>
  )
}

function NavLink({title, href, active}: { title: string, href: string, active: boolean }) {
  return <Link
    href={href}
    className={`border text-center rounded text-white py-1 px-2 hover:border-green-700 hover:bg-green-700
         ${active ? 'bg-green-700 border-green-700 ' : 'bg-green-700/50 border-green-700/50 active:bg-green-800'}`}
  >
    {title}
  </Link>
}
