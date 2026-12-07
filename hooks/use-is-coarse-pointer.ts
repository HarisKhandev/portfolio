"use client"

import { useEffect, useState } from "react"

/** True for touch / coarse pointers — disable magnetic & tilt effects. */
export function useIsCoarsePointer() {
  const [coarse, setCoarse] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(pointer: coarse)")
    setCoarse(media.matches)

    const onChange = (event: MediaQueryListEvent) => setCoarse(event.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  return coarse
}
