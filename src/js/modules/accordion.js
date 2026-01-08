initAccordion();

function initAccordion() {
  document.addEventListener("click", ({ target }) => {
    const toggle = target.closest("[data-accordion-toggle]");
    const parent = toggle?.closest("[data-accordion-parent]");
    const element = parent?.querySelector(":scope > [data-accordion-element]");

    if (!element) return;

    if (element.hasAttribute("data-opened")) {
      closeAccordion(parent);
      return;
    }

    openAccordion(parent);
  });
}

function openAccordion(parent) {
  if (!parent.matches("[data-accordion-parent]")) return;

  const isSingle = parent.hasAttribute("data-single");
  const toggle = parent.querySelector(":scope > [data-accordion-toggle]");
  const element = parent.querySelector(":scope > [data-accordion-element]");

  if (!toggle || !element) return;

  parent.setAttribute("data-opened", "");
  toggle.setAttribute("data-opened", "");
  element.setAttribute("data-opened", "");

  if (isSingle) {
    const siblings = [...parent.parentElement.children].filter((el) => el !== parent);

    siblings.forEach((sibling) => closeAccordion(sibling, true));
  }
}

function closeAccordion(parent, force = false) {
  if (!parent.matches("[data-accordion-parent]")) return;

  const isPersistent = force ? false : parent.hasAttribute("data-persistent");
  const toggle = parent.querySelector(":scope > [data-accordion-toggle]");
  const element = parent.querySelector(":scope > [data-accordion-element]");

  if (!toggle || !element || isPersistent) return;

  parent.removeAttribute("data-opened");
  toggle.removeAttribute("data-opened");
  element.removeAttribute("data-opened");
}
