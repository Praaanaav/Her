import { useValley } from '../store'

const Icon = {
  full: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" /></svg>,
}

export default function Overlay() {
  const { started, scrolled, focus, set } = useValley()
  const toggleFull = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())

  return (
    <div className="ui">
      <header className="bar">
        <span className="brand">Where flowers dream<small>Step into a world that blooms with life</small></span>
        <nav>
          <button className="pill icon" onClick={toggleFull} aria-label="Fullscreen" title="Fullscreen">{Icon.full}</button>
        </nav>
      </header>

      <div className={`scroll-hint ${started && scrolled < 0.02 && !focus ? 'on' : ''}`}>
        <span className="track"><span className="dot" /></span>
        <span>Scroll to wander · tap a flower</span>
      </div>

      <div className="journey" aria-hidden="true"><span style={{ transform: `scaleY(${scrolled})` }} /></div>

      <div className={`focus-card ${focus ? 'on' : ''}`}>
        {focus && (
          <>
            <strong>{focus.name}</strong>
            <em>{focus.latin}</em>
            <button className="pill" onClick={() => set({ focus: null })}>Return to the path</button>
          </>
        )}
      </div>
    </div>
  )
}
