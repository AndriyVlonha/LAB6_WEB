import { useCallback, useState } from 'react'
import { motion, animate } from 'framer-motion'
import data from '../data/trafficLightsData.json'
import './TrafficLights.css'

const Lamp = ({ light, instanceId, blinkCount, brightness, onClick }) => {
    const [blinking, setBlinking] = useState(false)
    const lampId = `lamp-${instanceId}-${light.id}`

    const handleClick = useCallback(async () => {
        if (blinking) return
        onClick(light.colorName)
        setBlinking(true)

        const el = document.getElementById(lampId)
        if (!el) { setBlinking(false); return }

        const frames = [brightness]
        for (let i = 0; i < blinkCount; i++) frames.push(0.07, brightness)

        await animate(el, { opacity: frames }, {
            duration: blinkCount * 0.4,
            ease: 'easeInOut',
        })
        setBlinking(false)
    }, [blinking, blinkCount, brightness, light, onClick, lampId])

    return (
        <motion.div
            className="lamp-wrap"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleClick}
            style={{ cursor: blinking ? 'not-allowed' : 'pointer' }}
            title={`${light.description}`}
        >
            <div className="lamp-socket" />
            <div
                id={lampId}
                className="lamp"
                style={{
                    '--color': light.color,
                    opacity: brightness,
                    filter: brightness < 0.85
                        ? `brightness(${0.55 + brightness * 0.5})`
                        : 'none',
                }}
            />
        </motion.div>
    )
}

const TrafficLights = ({ orientation = 'vertical', onLightClick, blinkCount = 3, brightness = 1, instanceId = 'default' }) => (
    <div className="traffic-lights">
        <motion.div
            className={`tl-housing tl-housing--${orientation}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        >
            {data.map(light => (
                <Lamp
                    key={light.id}
                    light={light}
                    instanceId={instanceId}
                    blinkCount={blinkCount}
                    brightness={brightness}
                    onClick={onLightClick}
                />
            ))}
        </motion.div>
    </div>
)

export default TrafficLights