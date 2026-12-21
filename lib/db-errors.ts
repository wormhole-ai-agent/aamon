function messages(error: unknown): Array<string> {
  const cause = error instanceof Error ? error.cause : undefined;
  return [error, cause].map(String);
}

export function isUniqueViolation(error: unknown): boolean {
  return messages(error).some((value) => value.includes("UNIQUE constraint"));
}

export function isForeignKeyViolation(error: unknown): boolean {
  return messages(error).some((value) =>
    value.includes("FOREIGN KEY constraint"),
  );
}
