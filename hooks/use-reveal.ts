"use client";

import { useInView } from "react-intersection-observer";

/**
 * Thin wrapper around react-intersection-observer tuned for our
 * scroll-reveal treatment. Returns a ref to attach and a boolean
 * that flips (and stays) true once the element enters the viewport.
 */
export function useReveal(threshold = 0.15) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold });
  return { ref, inView };
}
