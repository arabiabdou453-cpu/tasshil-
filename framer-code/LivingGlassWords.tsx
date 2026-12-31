import { forwardRef, useEffect, useRef, useState, type ComponentType } from "react"

// The four words of the hero list. Pointing at one (or tapping it on a phone) changes the symbol inside the living glass.
// 0 is the Dentilo letter, 1 to 4 are the words, in the order of GLYPHS in LivingGlass.tsx.
let back: any = 0
const send = (i: number) => window.dispatchEvent(new CustomEvent("tasshil-glyph", { detail: i }))
const pick = (i: number) => { clearTimeout(back); send(i) }
const release = (ms: number) => { clearTimeout(back); back = setTimeout(() => send(0), ms) }

function word(i: number, Component: any): ComponentType<any> {
    return forwardRef<any, any>(function GlassWord(props, ref) {
        const [on, setOn] = useState(false)
        useEffect(() => {
            const h = (e: any) => setOn(e.detail === i)
            window.addEventListener("tasshil-glyph", h)
            return () => window.removeEventListener("tasshil-glyph", h)
        }, [])
        const mouse = useRef(false)
        return (
            <Component
                {...props}
                ref={ref}
                className={[props.className, "tlg-word"].filter(Boolean).join(" ")}
                data-on={on}
                onPointerEnter={(e: any) => { props.onPointerEnter?.(e); mouse.current = e.pointerType === "mouse"; if (mouse.current) pick(i) }}
                onPointerLeave={(e: any) => { props.onPointerLeave?.(e); if (e.pointerType === "mouse") release(700) }}
                onClick={(e: any) => { props.onClick?.(e); pick(i); if (!mouse.current) release(3200) }}
            />
        )
    })
}

export function withGlassClients(Component): ComponentType<any> { return word(1, Component) }
export function withGlassRendezVous(Component): ComponentType<any> { return word(2, Component) }
export function withGlassStock(Component): ComponentType<any> { return word(3, Component) }
export function withGlassPaiements(Component): ComponentType<any> { return word(4, Component) }
