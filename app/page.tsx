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
          React Server Components are rendered on the server and are sent to the browser as RSC payloads.
          They are not hydrated and are therefore not interactive.
        </p>
        <p className="mt-4 text-justify">
          To add interactivity, you are recommended to replace parts of the Server Components with Client Components.
          Client Components will additionally send JavaScript to the browser so that the components can be hydrated and hence made interactive.
        </p>
        <p className="mt-4 text-justify">
          However, this is not the only way.
        </p>
        <p className="mt-4 text-justify">
          Developers have used either jQuery or vanilla JavaScript to add interactivity to HTML pages since 1995.
          Instead of Client Components, you can use any of these technologies.
        </p>
        <p className="mt-4 text-justify">
          Here, I demonstrate how to add interactivity to React Server Components without using Client Components.
          I will demonstrate using jQuery and Hotwire Stimulus, in addition to Client Components.
        </p>
      </div>
    </>
  );
}
