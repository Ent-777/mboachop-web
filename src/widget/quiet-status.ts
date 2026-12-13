// Exercise 5: a quieter status. Five quick clicks on "+" make five
// changes; a screen reader user wants to hear only the last one.
import { message } from "./messages.ts";

export function connectQuietStatus(
  root: HTMLElement,
  status: HTMLElement,
  delay = 500,
): void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  root.addEventListener("basketchange", ({ detail }) => {
    clearTimeout(timer); // a newer change replaces the waiting one
    timer = setTimeout(() => (status.textContent = message(detail)), delay);
  });
}
