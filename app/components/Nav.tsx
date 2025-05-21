import Link from "next/link"

type SelectedChoicesType = 'about' | 'jquery' | 'stimulus' | 'client-components'
type NavButtonType = 'aboutButton' | 'jQueryButton' | 'clientComponentsButton' | 'stimulusButton'

export default function Nav({selected}: { selected: SelectedChoicesType}) {
  type ChoiceTypes = {
    [key in SelectedChoicesType]: {
      [key in NavButtonType]: boolean
    }
  }

  const choices: ChoiceTypes = {
    'about': {
      'aboutButton': true,
      'jQueryButton': false,
      'clientComponentsButton': false,
      'stimulusButton': false
    },
    'jquery': {
      'aboutButton': false,
      'jQueryButton': true,
      'clientComponentsButton': false,
      'stimulusButton': false
    },
    'stimulus': {
      'aboutButton': false,
      'jQueryButton': false,
      'clientComponentsButton': false,
      'stimulusButton': true
    },
    'client-components': {
      'aboutButton': false,
      'jQueryButton': false,
      'clientComponentsButton': true,
      'stimulusButton': false
    },
  }

  return(
    <nav className="mb-8 flex flex-row justify-center gap-4 items-center">
      <Link
        href="/"
        className={`border text-center rounded text-white py-1 px-2 hover:border-green-700 hover:bg-green-700
         ${choices[selected]['aboutButton'] ? 'bg-green-700 border-green-700 ' : 'bg-green-700/50 border-green-700/50'}`}
      >
        About
      </Link>
      <Link
        href="/jquery"
        className={`border text-center rounded text-white py-1 px-2 hover:border-green-700 hover:bg-green-700
         ${choices[selected]['jQueryButton'] ? 'bg-green-700 border-green-700 ' : 'bg-green-700/50 border-green-700/50'}`}
      >
        with jQuery
      </Link>
      <Link
        href="/stimulus"
        className={`border text-center rounded text-white py-1 px-2 hover:border-green-700 hover:bg-green-700
         ${choices[selected]['stimulusButton'] ? 'bg-green-700 border-green-700 ' : 'bg-green-700/50 border-green-700/50'}`}
      >
        with Stimulus
      </Link>
      <Link
        href="/client-components"
        className={`border text-center rounded text-white py-1 px-2 hover:border-green-700 hover:bg-green-700
         ${choices[selected]['clientComponentsButton'] ? 'bg-green-700 border-green-700 ' : 'bg-green-700/50 border-green-700/50'}`}
      >
        with Client Components
      </Link>
    </nav>
  )
}
