// @ts-nocheck
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Video section that sits right after the Tasshil hero.
// Visitors see nothing, and the section takes no height, until a YouTube link or a video file is set.
// In the Framer editor an empty section shows a reserved frame, so the place is easy to find.

const CSS = `
.tsv{width:100%;container-type:inline-size}
.tsv-in{box-sizing:border-box;max-width:1440px;margin:0 auto;padding:56px 20px 0}
@container (min-width:810px){.tsv-in{padding:80px 32px 0}}
@container (min-width:1200px){.tsv-in{padding:80px 48px 0 118px}}
.tsv-mono{font:400 16px/1.25 "Atkinson Hyperlegible Mono",ui-monospace,monospace;letter-spacing:-.04em;text-transform:uppercase;color:#292B3A}
.tsv-head{display:flex;justify-content:space-between;gap:16px;margin-bottom:24px}
.tsv-frame{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden}
.tsv-frame>iframe,.tsv-frame>video{position:absolute;inset:0;width:100%;height:100%;border:0;background:#292B3A;object-fit:contain}
.tsv-cover{position:absolute;inset:0;display:block;width:100%;height:100%;margin:0;padding:0;border:0;text-align:left;color:#fff;background:radial-gradient(60% 80% at 22% 30%,rgba(59,30,255,.20),transparent 70%),radial-gradient(55% 75% at 80% 72%,rgba(93,249,192,.55),transparent 70%),#EDF4FC;clip-path:polygon(0 0,calc(100% - 38px) 0,calc(100% - 38px) 37px,100% 37px,100% 100%,0 100%)}
button.tsv-cover{cursor:pointer}
.tsv-cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.22,1,.36,1)}
button.tsv-cover:hover img{transform:scale(1.02)}
.tsv-bar{position:absolute;left:0;bottom:0;display:flex;align-items:flex-end;max-width:100%}
.tsv-play{flex:none;display:grid;place-items:center;width:64px;height:64px;background:#292B3A}
.tsv-play svg{width:22px;height:24px;fill:#5DF9C0;transition:transform .3s}
button.tsv-cover:hover .tsv-play svg{transform:scale(1.15)}
.tsv-label{padding:0 20px;min-height:44px;display:flex;align-items:center;background:#3B1EFF;color:#fff;font:600 14px/1.2 "Geist","Inter",sans-serif;letter-spacing:-.03em;text-transform:uppercase}
.tsv-note{position:absolute;left:24px;top:24px;right:62px;margin:0}
@container (min-width:810px){.tsv-play{width:96px;height:96px}.tsv-play svg{width:30px;height:34px}.tsv-label{min-height:52px;font-size:16px}}
.tsv-cover:focus-visible{outline:4px solid #3B1EFF;outline-offset:-8px}
@media (prefers-reduced-motion:reduce){.tsv-cover img,.tsv-play svg{transition:none!important;transform:none!important}}
`

function youtubeId(url) {
    const m = String(url || "").match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/)
    return m ? m[1] : null
}

/**
 * Tasshil video
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1440
 */
export default function TasshilVideo({ youtube, file, poster, kicker = "[En vidéo]", label = "Voir la vidéo", title = "Présentation de Tasshil", showEmpty = false, style }) {
    const [playing, setPlaying] = React.useState(false)
    const player = React.useRef(null)
    const inEditor = RenderTarget.current() === RenderTarget.canvas
    const yt = youtubeId(youtube)
    const ready = Boolean(yt || file)

    React.useEffect(() => { setPlaying(false) }, [yt, file])
    React.useEffect(() => { if (playing) player.current?.focus?.() }, [playing])

    if (!ready && !inEditor && !showEmpty) return null

    // No YouTube thumbnail here: nothing is requested from Google before the visitor presses play.
    const image = poster?.src ? poster : null
    const cover = (
        <>
            {image && <img src={image.src} srcSet={image.srcSet} sizes="(min-width:1440px) 1274px, 100vw" alt="" loading="lazy" draggable={false} />}
            {!ready && inEditor && <p className="tsv-mono tsv-note">Place réservée à votre vidéo. Les visiteurs ne voient rien ici tant qu’elle n’est pas ajoutée.</p>}
            <span className="tsv-bar">
                <span className="tsv-play" aria-hidden="true"><svg viewBox="0 0 22 24"><path d="M1 0v24l21-12z" /></svg></span>
                <span className="tsv-label">{ready ? label : "Vidéo bientôt"}</span>
            </span>
        </>
    )

    return (
        <div className="tsv" style={style}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <section className="tsv-in" aria-label={title}>
                <div className="tsv-head">
                    <span className="tsv-mono">{kicker}</span>
                    <span className="tsv-mono">Tasshil · DZ</span>
                </div>
                <div className="tsv-frame">
                    {ready && playing && yt && (
                        <iframe ref={player} src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&playsinline=1&hl=fr`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
                    )}
                    {ready && playing && !yt && <video ref={player} src={file} poster={poster?.src} controls autoPlay playsInline aria-label={title} />}
                    {ready && !playing && (
                        <button type="button" className="tsv-cover" aria-label={`${label} : ${title}`} onClick={() => !inEditor && setPlaying(true)}>{cover}</button>
                    )}
                    {!ready && <div className="tsv-cover">{cover}</div>}
                </div>
            </section>
        </div>
    )
}

addPropertyControls(TasshilVideo, {
    youtube: { type: ControlType.String, title: "Lien YouTube", placeholder: "https://youtu.be/…" },
    file: { type: ControlType.File, title: "Ou fichier", allowedFileTypes: ["mp4", "webm"] },
    poster: { type: ControlType.ResponsiveImage, title: "Image" },
    kicker: { type: ControlType.String, title: "Repère", defaultValue: "[En vidéo]" },
    label: { type: ControlType.String, title: "Bouton", defaultValue: "Voir la vidéo" },
    title: { type: ControlType.String, title: "Titre", defaultValue: "Présentation de Tasshil" },
    showEmpty: { type: ControlType.Boolean, title: "Sans vidéo", enabledTitle: "Visible", disabledTitle: "Caché", defaultValue: false },
})
