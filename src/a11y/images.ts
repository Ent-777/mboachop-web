// Exercise 2: a seventh rule. Every <img> needs an alt attribute;
// alt="" is right for a decorative image (screen readers skip it).
import type { Finding } from "./audit.ts";

export function imageFindings(doc: Document): Finding[] {
  return [...doc.querySelectorAll("img:not([alt])")].map((img) => ({
    rule: "alt",
    message: `<img src="${img.getAttribute("src")}"> has no alt`,
  }));
}
