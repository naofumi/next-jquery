'use client'
import Script from 'next/script'

export default function StimulusScript() {
  return (
    <Script
      id="script-stimulus"
      src="/scripts/stimulus-controllers.js"
      strategy="afterInteractive"
      type="module"
    />
  )
}
