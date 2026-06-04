/**
 * Pexels CDN only — every ID below was verified with HTTP 200.
 * Format: https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg
 */
export function pexels(id: number, width = 600): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`
}

/** Verified portrait / people photos */
export const portraits = {
  man1: pexels(2379004, 400),
  man2: pexels(220453, 400),
  woman1: pexels(774909, 400),
  man3: pexels(91227, 400),
  woman2: pexels(1181690, 400),
  man4: pexels(1222271, 400),
  woman3: pexels(1239291, 400),
  man5: pexels(1681010, 400),
} as const
