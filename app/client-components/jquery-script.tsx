'use client'
import Script from 'next/script'
import '../scripts/accordion'

export default function JQueryScript() {
  return (
    <Script
      id="script-jquery"
      src="https://code.jquery.com/jquery-3.6.0.min.js"
      strategy="beforeInteractive"
    />
  )
}
