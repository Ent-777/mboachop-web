// Exercise 4: Delete on any control of a line removes that line.
// It presses the line's own Remove button, so Step 11's focus rule and
// Step 8's message apply unchanged.
export function connectDeleteKey(lines: HTMLElement): void {
  lines.addEventListener("keydown", (event) => {
    if (event.key !== "Delete") return;
    const li = (event.target as Element).closest("li");
    li?.querySelector<HTMLElement>('[data-action="remove"]')?.click();
  });
}
