import Nav from "@/app/components/Nav"

export default function About() {
  return (
    <>
      <div className="max-w-xl mx-auto mt-16">
        <Nav selected="about" />
        <h1 className="text-center text-5xl text-green-700">About This Site</h1>
        <p className="mt-8 text-center text-xl">
          Adding interactivity to React Server Components.
        </p>
        <p className="mt-4 text-justify">
          React Server Components (&quot;use server&quot; in Next.js App Router) are rendered ahead of time.
          Only the RSC payload is sent to the browser. They are not hydrated and are therefore not interactive.
        </p>
        <p className="mt-4 text-justify">
          To add interactivity, you are recommended to replace parts of the Server Components with React Client Components,
          which will be sent to the browser and hydrated.
        </p>
        <p className="mt-4 text-justify">
          However, this is not the only way.
        </p>
        <p className="mt-4 text-justify">
          Once on the browser, React Server Components are just HTML.
          There is no need to use React to add interactivity.
          Developers have used either jQuery or vanilla JavaScript to add interactivity to HTML pages since 1995.
        </p>
        <p className="mt-4 text-justify">
          Here, I demonstrate how to add interactivity to React Server Components using jQuery,
          Hotwire Stimulus and React Client Components.
        </p>
      </div>
    </>
  );
}
