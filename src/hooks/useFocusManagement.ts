import { useRef } from 'react';

/**
 * Tracks whether the overlay just transitioned from hidden → visible so
 * the PlayButton can claim `hasTVPreferredFocus` exactly once per show.
 */
export default function useFocusManagement(show: boolean) {
  const prevShow = useRef(false);

  const isFirstFocus = show && !prevShow.current;

  prevShow.current = show;

  return { isFirstFocus };
}
