import { forwardRef, useCallback, useEffect, useRef, type ComponentType } from "react"

// Goes on the frame that holds the hero list (Clients, Rendez-vous, Stock, Paiements). Pointing at a line, or tapping it on a
// phone, changes the symbol inside the living glass. 0 is the Dentilo letter, 1 to 4 are the lines, in the order of GLYPHS in
// LivingGlass.tsx. It listens on the frame itself, so the text layers stay normal, editable text.
export function withGlassWords(Component): ComponentType<any> {
    return forwardRef<any, any>(function GlassWords(props, ref) {
        const own = useRef<HTMLElement | null>(null)
        const set = useCallback((el: HTMLElement | null) => {
            own.current = el
            if (typeof ref === "function") ref(el)
            else if (ref) (ref as any).current = el
        }, [ref])
        useEffect(() => {
            const el = own.current
            if (!el || !el.addEventListener) return
            let back: any = 0, now = 0, mouse = false
            const lines = () => Array.from(el.querySelectorAll("p"))
            const send = (i: number) => { if (i !== now) window.dispatchEvent(new CustomEvent("tasshil-glyph", { detail: i })) }
            const release = (ms: number) => { clearTimeout(back); back = setTimeout(() => send(0), ms) }
            const at = (e: Event) => lines().indexOf((e.target as HTMLElement).closest?.("p") as any) + 1
            const pick = (i: number) => { if (i) { clearTimeout(back); send(i) } }
            const over = (e: PointerEvent) => { mouse = e.pointerType === "mouse"; if (mouse) pick(at(e)) }
            const leave = (e: PointerEvent) => { if (e.pointerType === "mouse") release(700) }
            const click = (e: Event) => { const i = at(e); pick(i); if (i && !mouse) release(3200) }
            const show = (e: any) => { now = e.detail || 0; lines().forEach((p, i) => p.toggleAttribute("data-on", i + 1 === now)) }
            el.classList.add("tlg-words")
            el.addEventListener("pointerover", over); el.addEventListener("pointerleave", leave); el.addEventListener("click", click)
            window.addEventListener("tasshil-glyph", show)
            return () => {
                clearTimeout(back)
                el.removeEventListener("pointerover", over); el.removeEventListener("pointerleave", leave); el.removeEventListener("click", click)
                window.removeEventListener("tasshil-glyph", show)
            }
        }, [])
        return <Component {...props} ref={set} />
    })
}
