const SIGNATURES = [
  {
    type: "image/png",
    extension: "png",
    offset: 0,
    bytes: [0x89, 0x50, 0x4e, 0x47],
  },
  {
    type: "image/jpeg",
    extension: "jpg",
    offset: 0,
    bytes: [0xff, 0xd8, 0xff],
  },
  {
    type: "image/webp",
    extension: "webp",
    offset: 8,
    bytes: [0x57, 0x45, 0x42, 0x50],
  },
  {
    type: "image/gif",
    extension: "gif",
    offset: 0,
    bytes: [0x47, 0x49, 0x46, 0x38],
  },
] as const;

export function detectImageFormat(
  bytes: Uint8Array,
): { type: string; extension: string } | null {
  return (
    SIGNATURES.find((signature) =>
      signature.bytes.every(
        (byte, index) => bytes[signature.offset + index] === byte,
      ),
    ) ?? null
  );
}
