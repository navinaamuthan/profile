/** Stable element id for a work entry, shared by Work, RoleFit and the palette. */
export function projectId(name: string): string {
  return (
    "work-" +
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  );
}
