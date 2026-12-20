// Arrow buttons for the picture strips and the switch between iPad, iPhone and Mac.
// Without this script all strips are shown and still scroll by swiping.
for (const gallery of document.querySelectorAll(".gallery")) {
  const strip = gallery.querySelector(".strip");
  const prev = gallery.querySelector(".prev");
  const next = gallery.querySelector(".next");

  const step = () => strip.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(strip).columnGap);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const move = (direction) => strip.scrollBy({ left: direction * step(), behavior: reduceMotion ? "auto" : "smooth" });

  const update = () => {
    prev.disabled = strip.scrollLeft < 4;
    next.disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 4;
  };

  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  strip.addEventListener("scroll", update, { passive: true });
  // A hidden strip has no width yet: measure again once it is shown or the window changes.
  new ResizeObserver(update).observe(strip);
  prev.hidden = next.hidden = false;
  update();
}

const devices = document.querySelector(".devices");
if (devices) {
  const buttons = [...devices.querySelectorAll("button")];
  const show = (chosen) => {
    for (const button of buttons) {
      const isChosen = button === chosen;
      button.setAttribute("aria-pressed", String(isChosen));
      document.getElementById(button.dataset.gallery).hidden = !isChosen;
    }
  };
  for (const button of buttons) button.addEventListener("click", () => show(button));
  devices.hidden = false;
  show(buttons[0]);
}
