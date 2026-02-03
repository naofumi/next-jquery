import { Application, Controller } from 'https://cdn.jsdelivr.net/npm/stimulus@3.2.2/+esm'

window.Stimulus = Application.start()

Stimulus.register('accordion', class extends Controller {
  static targets = ['togglable']
   
  toggle() {
    this.togglableTarget.ariaExpanded = this.togglableTarget.ariaExpanded === "true" ? "false" : "true";
  }
})
