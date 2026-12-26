import { useCallback, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import languages from './utils/languageData.json'
import { loadFonts } from './utils/fonts'
import { buildAtlas } from './utils/textAtlas'
import { buildFlower } from './utils/petalCoordinates'
import Experience from './components/Experience'
import Opening from './love/Opening'
import Dedication, { recipient } from './love/Dedication'

export default function App() {
  const [data, setData] = useState(null)
  const [showOpening, setShowOpening] = useState(true)
  const [playId, setPlayId] = useState(null)
  const [finished, setFinished] = useState(false)
  const onBloom = useCallback(() => setFinished(true), [])
  const replay = useCallback(() => {
    setFinished(false)
    setPlayId((n) => n + 1)
  }, [])

  useEffect(() => {
    loadFonts().then((stacks) => {
      const signature = { font: 'latin', text: recipient }
      const atlas = buildAtlas([...languages, signature], stacks)
      const small = Math.min(window.innerWidth, window.innerHeight) < 700
      const flower = buildFlower(atlas.entries.slice(0, -1), {
        density: small ? 0.6 : 1, signature: atlas.entries.at(-1),
      })
      setData({ atlas, flower })
    })
  }, [])

  useEffect(() => {
    if (playId === null) return
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector('dialog[open]')) return
      if (e.key === 'r' || e.key === 'R') replay()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [playId, replay])

  return (
    <main>
      {playId !== null && data && (
        <div className={finished ? 'garden bloomed' : 'garden'}>
          <Canvas
            dpr={[1, 2]}
            gl={{ antialias: false, powerPreference: 'high-performance' }}
            camera={{ fov: 38, near: 0.05, far: 250, position: [3, 2, 4] }}
            aria-label="A pink flower made of love notes in 117 languages"
          >
            <Experience key={playId} {...data} playId={playId} onBloom={onBloom} />
          </Canvas>
        </div>
      )}
      {showOpening && (
        <Opening onStart={() => setPlayId(0)} starting={playId !== null}
          leaving={playId !== null && !!data} onExit={() => setShowOpening(false)} />
      )}
      {finished && <Dedication onReplay={replay} />}
    </main>
  )
}
