import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TrafficLights from '../components/TrafficLights'
import './TrafficLightPage.css'

const makeLight = (id) => ({
    id,
    name: id === 1 ? 'Світлофор #1' : `Світлофор #${id}`,
    clicks: { red: 0, yellow: 0, green: 0 },
})

const VerticalTrafficLight = () => {
    const [lights, setLights] = useState([makeLight(1)])
    const [blinkCount, setBlinkCount] = useState(3)
    const [brightness, setBrightness] = useState(1.0)

    const addLight = () => setLights(p => [...p, makeLight(Date.now())])
    const removeLight = (id) => setLights(p => p.filter(l => l.id !== id))
    const handleClick = (lightId, color) =>
        setLights(p => p.map(l =>
            l.id !== lightId ? l
                : { ...l, clicks: { ...l.clicks, [color]: l.clicks[color] + 1 } }
        ))

    const total = lights.reduce((s, l) =>
        s + l.clicks.red + l.clicks.yellow + l.clicks.green, 0)

    return (
        <div className="tl-page">
            <aside className="tl-sidebar">
                <div className="tl-sidebar-header">
                    <p className="tl-sidebar-eyebrow">Вертикальний</p>
                    <h2 className="tl-sidebar-title">Світлофор</h2>
                </div>

                <div className="tl-controls">
                    <label className="ctrl-group">
                        <span className="ctrl-label">Кількість морганнь</span>
                        <div className="ctrl-row">
                            <input type="range" min="1" max="10" step="1"
                                value={blinkCount}
                                onChange={e => setBlinkCount(Number(e.target.value))}
                                className="ctrl-slider" />
                            <span className="ctrl-val">{blinkCount}x</span>
                        </div>
                    </label>

                    <label className="ctrl-group">
                        <span className="ctrl-label">Яскравість</span>
                        <div className="ctrl-row">
                            <input type="range" min="0.15" max="1" step="0.05"
                                value={brightness}
                                onChange={e => setBrightness(parseFloat(e.target.value))}
                                className="ctrl-slider" />
                            <span className="ctrl-val">{Math.round(brightness * 100)}%</span>
                        </div>
                        <div className="brightness-strip" style={{ opacity: brightness }} />
                    </label>

                    <hr className="ctrl-divider" />

                    <div className="tl-stats-mini">
                        <span className="tl-stats-label">Світлофорів</span>
                        <span className="tl-stats-num">{lights.length}</span>
                        <span className="tl-stats-sep" />
                        <span className="tl-stats-label">Кліків</span>
                        <span className="tl-stats-num accent">{total}</span>
                    </div>

                    <button className="ctrl-add" onClick={addLight}>
                        + Додати світлофор
                    </button>
                </div>
            </aside>

            <section className="tl-stage">
                <AnimatePresence mode="popLayout">
                    {lights.map(light => (
                        <motion.div key={light.id} className="tl-card"
                            initial={{ opacity: 0, y: 32, scale: 0.92 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85, y: -16 }}
                            layout
                            transition={{ type: 'spring', stiffness: 280, damping: 24 }}>

                            <div className="tl-card-header">
                                <span className="tl-card-name">{light.name}</span>
                                {lights.length > 1 && (
                                    <button className="tl-btn tl-btn-danger"
                                        onClick={() => removeLight(light.id)}>✕</button>
                                )}
                            </div>

                            <div className="tl-card-body">
                                {/* instanceId = light.id — унікальний для кожного світлофора */}
                                <TrafficLights
                                    orientation="vertical"
                                    instanceId={light.id}
                                    onLightClick={c => handleClick(light.id, c)}
                                    blinkCount={blinkCount}
                                    brightness={brightness}
                                />
                            </div>

                            <div className="tl-card-stats">
                                {[{ k: 'red', h: '#ff3b3b' }, { k: 'yellow', h: '#ffc107' }, { k: 'green', h: '#00e676' }].map(({ k, h }) => (
                                    <div key={k} className="tl-stat">
                                        <span className="tl-stat-dot" style={{ background: h }} />
                                        <span className="tl-stat-val">{light.clicks[k]}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </section>
        </div>
    )
}

export default VerticalTrafficLight