import type {Metadata} from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Next jQuery",
  description: "A Frankenstein of Next.js and jQuery",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
    <head>
      {/* Scripts to load jQuery and the jQuery code */}
      <Script
        id="script-jquery"
        src="https://code.jquery.com/jquery-3.6.0.min.js"
        strategy="beforeInteractive"
      />
      <Script
        id="script-application"
        strategy="afterInteractive">
        {`
          $(document).on("click", "[data-accordion='toggle']", function (event) {
          const toggle = event.currentTarget
        
          toggle.ariaExpanded = toggle.ariaExpanded === "true" ? "false" : "true";
          });
        `}
      </Script>

      {/* Scripts to load Stimulus and the Stimulus controller code */}
      <Script
        id="script-stimulus-application"
        strategy="afterInteractive"
        type="module"
      >
        {`
        import { Application, Controller } from 'https://cdn.jsdelivr.net/npm/stimulus@3.2.2/+esm'
        window.Stimulus = Application.start()
        
        Stimulus.register('accordion', class extends Controller {
          static targets = ['togglable']
           
          toggle() {
            this.togglableTarget.ariaExpanded = this.togglableTarget.ariaExpanded === "true" ? "false" : "true";
          }
        })
        `}
      </Script>
    </head>
    <body>
      {children}
    </body>
    </html>
  );
}
