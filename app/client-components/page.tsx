import Nav from "@/app/components/Nav"
import AccordionToggle from "@/app/client-components/components/AccordionToggle"
import AccordionChevron from "@/app/components/AccordionChevron"
import {SourceCodeLink} from "@/app/components/SourceCodeLink"

export default function ClientComponents() {
  return (
    <>
      <div className="max-w-xl mx-auto mt-16">
        <Nav selected="client-components" />
        <h1 className="mt-16 text-center text-5xl text-green-700">Next with Client Components</h1>
        <p className="mt-8 text-center text-xl">
          Using Client Components inside Next.js Server Components.
        </p>
        <div className="mt-4">
          <SourceCodeLink href="https://github.com/naofumi/next-jquery/blob/main/app/client-components/page.tsx"/>
        </div>
        <p className="mt-4">
          This page is rendered using Server Components in the Next.js App Router.
          To add reactivity to the accordion, we use Client Components.
          Only the AccordionToggle is a Client Component.
        </p>
        <p className="mt-4">
          This part is a Server Component.
        </p>
        <p className="mt-4">
          This page is rendered using Server Components in the Next.js App Router,
          but to add reactivity to the accordion, we used a Client Component.
        </p>
        <div className="mt-4 border border-green-300 rounded-lg">
          <AccordionToggle className="group peer bg-green-300 text-green-700 cursor-pointer rounded-t-lg
            h-8 font-bold p-2 flex flex-row justify-between items-center
            aria-[expanded=false]:rounded-b-lg hover:bg-green-200">
            <span>Title – This is a Server Component wrapped in a Client Component.</span>
            <AccordionChevron/>
          </AccordionToggle>
          <div className="peer-aria-[expanded=false]:hidden
            text-gray-600
            h-32 p-2 rounded-b-lg"
          >
            Accordion Content – This part is a Server Component.
          </div>
        </div>
      </div>
    </>
  );
}
