const FIX_ATTR = "data-eleazar-fix";

/* ===== API pública ===== */

export function applyAutoFix(
  issueId: string,
  selectors: string[]
) {
  selectors.forEach((selector) => {
    try {
      const elements = document.querySelectorAll(selector);

      elements.forEach((el) => {
        const htmlEl = el as HTMLElement;

        switch (issueId) {
          case "image-alt":
            fixImageAlt(htmlEl);
            break;

          case "button-name":
            fixButtonName(htmlEl);
            break;

          case "link-name":
            fixLinkName(htmlEl);
            break;

          case "color-contrast":
            fixColorContrast(htmlEl);
            break;

          default:
            // no-op
            break;
        }
      });
    } catch {
      console.warn("Selector inválido:", selector);
    }
  });
}

export function clearAutoFixes() {
  const elements = document.querySelectorAll(`[${FIX_ATTR}]`);

  elements.forEach((el) => {
    const htmlEl = el as HTMLElement;

    // revert simple
    htmlEl.removeAttribute("aria-label");
    htmlEl.removeAttribute("data-eleazar-original-bg");
    htmlEl.removeAttribute("data-eleazar-original-color");

    htmlEl.style.backgroundColor = "";
    htmlEl.style.color = "";

    htmlEl.removeAttribute(FIX_ATTR);
  });
}

/* ===== fixes concretos ===== */

function fixImageAlt(el: HTMLElement) {
  if (el.tagName === "IMG") {
    const img = el as HTMLImageElement;

    if (!img.alt) {
      img.alt = "Imagen";
      markFixed(img);
    }
  }
}

function fixButtonName(el: HTMLElement) {
  if (el.tagName === "BUTTON") {
    if (!el.innerText.trim()) {
      el.setAttribute("aria-label", "Botón");
      markFixed(el);
    }
  }
}

function fixLinkName(el: HTMLElement) {
  if (el.tagName === "A") {
    if (!el.textContent?.trim()) {
      el.setAttribute("aria-label", "Enlace");
      markFixed(el);
    }
  }
}

function fixColorContrast(el: HTMLElement) {
  const style = window.getComputedStyle(el);

  // guardar originales
  el.setAttribute("data-eleazar-original-bg", style.backgroundColor);
  el.setAttribute("data-eleazar-original-color", style.color);

  // fix simple (no perfecto, pero visible)
  el.style.backgroundColor = "#000";
  el.style.color = "#fff";

  markFixed(el);
}

/* ===== helper ===== */

function markFixed(el: HTMLElement) {
  el.setAttribute(FIX_ATTR, "true");
  el.style.outline = "2px dashed lime";
}