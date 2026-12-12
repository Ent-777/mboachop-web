import type { Vendor } from "./menu.ts";

export function isOpenAt(
  vendor: Pick<Vendor, "opensAt" | "closesAt">,
  time: string,
): boolean {
  return vendor.opensAt <= time && time < vendor.closesAt;
}