// Exercise 3: Escape in a quantity box puts it back to 1.
export function connectEscape(catalogue: HTMLElement): void {
  catalogue.addEventListener("keydown", (event) => {
    const box = event.target;
    if (event.key !== "Escape" || !(box instanceof HTMLInputElement)) return;
    box.value = "1";
    box.select(); // ready to type over
  });
}
