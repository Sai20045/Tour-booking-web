import { useMatches } from 'react-router-dom'

// True on pages whose route has `handle: { overlayNav: true }` (see router.tsx):
// they start with a full-bleed photo, so the navbar sits on top of it.
export function useOverlayNav(): boolean {
  return useMatches().some((match) => (match.handle as { overlayNav?: boolean } | undefined)?.overlayNav)
}
