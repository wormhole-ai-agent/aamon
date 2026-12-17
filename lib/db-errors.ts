export function isUniqueViolation(error: unknown): boolean {
  const cause = error instanceof Error ? error.cause : undefined;
  return [error, cause].some((value) =>
    String(value).includes("UNIQUE constraint"),
  );
}
