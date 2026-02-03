$(document).on("click", "[data-accordion='toggle']", function (event) {
  const toggle = event.currentTarget

  toggle.ariaExpanded = toggle.ariaExpanded === "true" ? "false" : "true";
});
