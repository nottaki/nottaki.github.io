import { useEffect } from "react"
import { useLocation } from "react-router"

/**
 * Resets scroll position to the top of the page on route change.
 *
 * Why: In an SPA there's no full page reload, so the browser retains
 * the previous route's scroll offset. Without this, navigating to a
 * new page (e.g. via a footer link) opens at the same scroll position
 * — often the bottom — instead of the top.
 */
export default function AutoScrollTop() {
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [pathname])

    return null
}
