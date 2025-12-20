import Nav from "@/app/components/Nav"
import AccordionToggle from "@/app/client-components/components/AccordionToggle"
import AccordionChevron from "@/app/components/AccordionChevron"
import {SourceCodeLink} from "@/app/components/SourceCodeLink"
import type {Metadata} from "next"
import AccordionContent from "@/app/client-components/components/AccordionContent"
import Accordion from "@/app/client-components/components/Accordion"

export const metadata: Metadata = {
  title: "Next with Client Components | Next jQuery",
};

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
        </p>
        <p className="mt-4">
          The only interactive element is the accordion title that toggles the hide/display state.
          We use a Client Component (AccordionToggle) to wrap the title.
        </p>
        <Accordion>
          <AccordionToggle>
            <span>Title – This is a Client Component.</span>
            <AccordionChevron/>
          </AccordionToggle>
          <AccordionContent>
            Accordion Content – This part is a Server Component.
          </AccordionContent>
        </Accordion>
      </div>
    </>
  );
}
