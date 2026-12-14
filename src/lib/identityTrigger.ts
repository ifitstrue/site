export type Rect = {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
};

export function overlapRatio(elementRect: Rect, targetRect: Rect): number {
  const overlapWidth = Math.max(
    0,
    Math.min(elementRect.right, targetRect.right) - Math.max(elementRect.left, targetRect.left),
  );
  const overlapHeight = Math.max(
    0,
    Math.min(elementRect.bottom, targetRect.bottom) - Math.max(elementRect.top, targetRect.top),
  );
  const elementArea = elementRect.width * elementRect.height;
  return elementArea > 0 ? (overlapWidth * overlapHeight) / elementArea : 0;
}

export function allIdentityTargetsMatched(
  overlaps: readonly number[],
  threshold = 0.6,
): boolean {
  for (const overlap of overlaps) {
    if (!Number.isFinite(overlap) || overlap < threshold) return false;
  }
  return overlaps.length > 0;
}
