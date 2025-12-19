import Nav from "@/app/components/Nav"
import AccordionChevron from "@/app/components/AccordionChevron"
import {SourceCodeLink} from "@/app/components/SourceCodeLink"

export default function Home() {
  return (
    <>
      <div className="max-w-xl mx-auto mt-16">
        <Nav selected="stimulus" />
        <h1 className="mt-16 text-center text-5xl text-green-700">Next with Stimulus</h1>
        <p className="mt-8 text-center text-xl">
          Using Stimulus inside React Server Components.
        </p>
        <div className="mt-4">
          <SourceCodeLink href="https://github.com/naofumi/next-jquery/blob/main/app/stimulus/page.tsx"/>
        </div>
        <p className="mt-4">
          This page is rendered using Server Components in the Next.js App Router.
          There are no Client Components involved.
          Instead, the accordion is implemented using Stimulus.
        </p>
        <p className="mt-4">
          Stimulus uses the Mutation Observer API to detect changes in the DOM and attach event handers.
          It is ideal for pages that use soft-navigation or dynamically render DOM in and out.
        </p>
        <div className="mt-4 border border-green-300 rounded-lg">
          {/* Find the Stimulus controller code in app/layout.tsx */}
          <div
            data-controller="accordion"
            data-accordion-target="togglable"
            data-action="click->accordion#toggle"
            aria-expanded="false"
            className="group peer bg-green-300 text-green-700 cursor-pointer rounded-t-lg
            h-8 font-bold p-2 flex flex-row justify-between items-center
            aria-[expanded=false]:rounded-b-lg hover:bg-green-200"
          >
            <span>Title – This part has the Stimulus `data-action` attribute.</span>
            <AccordionChevron/>
          </div>
          <div
            className="peer-aria-[expanded=false]:hidden
            text-gray-600
            h-32 p-2 rounded-b-lg"
          >
            Accordion Content
          </div>
        </div>
      </div>
    </>
  );
}
