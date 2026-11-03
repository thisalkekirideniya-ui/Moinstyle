import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import Lenis from 'lenis'

const AppContext = createContext(null)

export const useApp = () => useContext(AppContext)

export function AppProvider({ children }) {
  const [ready, setReady] = useState(false)
  const lenis = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis({ lerp: 0.09, autoRaf: true })
    lenis.current = instance
    return () => {
      instance.destroy()
      lenis.current = null
    }
  }, [])

  const lockScroll = useCallback((locked) => {
    document.documentElement.style.overflow = locked ? 'hidden' : ''
    if (locked) lenis.current?.stop()
    else lenis.current?.start()
  }, [])

  const scrollTop = useCallback(() => {
    window.scrollTo(0, 0)
    lenis.current?.scrollTo(0, { immediate: true, force: true })
  }, [])

  const scrollToElement = useCallback((element, offset = -80) => {
    if (lenis.current) lenis.current.scrollTo(element, { offset, duration: 1.4 })
    else window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY + offset })
  }, [])

  const value = useMemo(
    () => ({ ready, setReady, lockScroll, scrollTop, scrollToElement }),
    [ready, lockScroll, scrollTop, scrollToElement],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
