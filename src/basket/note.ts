import type { Basket, BasketLine } from "./basket.ts";

export const MAX_NOTE = 140;
export type NoteResult =
  | { ok: true; basket: Basket }
  | { ok: false; error: "NOT_IN_BASKET" | "NOTE_TOO_LONG" };

export function setNote(
  basket: Basket,
  productId: string,
  note: string,
): NoteResult {
  if (!basket.some((l) => l.productId === productId)) {
    return { ok: false, error: "NOT_IN_BASKET" };
  }
  const text = note.trim();
  if (text.length > MAX_NOTE) return { ok: false, error: "NOTE_TOO_LONG" };
  const withNote = (line: BasketLine): BasketLine => {
    const { note: _old, ...rest } = line; // drop the old note, if any
    return text === "" ? rest : { ...rest, note: text };
  };
  return {
    ok: true,
    basket: basket.map((l) => (l.productId === productId ? withNote(l) : l)),
  };
}
