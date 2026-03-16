import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Home.css'

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay },
})

export default function Home() {
    return (
        <div className="home-container">
            <div className="home-content">

                <motion.h1 className="home-title" {...fadeUp(0)}>
                    Лабораторна робота №6
                </motion.h1>

                <motion.section className="task-section" {...fadeUp(0.1)}>
                    <h2>Мета роботи</h2>
                    <p>
                        Навчитися працювати з анімацією в React за допомогою бібліотеки{' '}
                        <code>framer-motion</code>. Реалізувати ефект «моргання» при кліку
                        на колір світлофора зі змінною яскравістю та кількістю морганнь.
                    </p>
                </motion.section>

                <motion.section className="task-section" {...fadeUp(0.15)}>
                    <h2>Завдання</h2>
                    <ol className="task-list">
                        <li>При кліканні на колір світлофора реалізувати ефект «моргання» з використанням бібліотеки <code>motion</code></li>
                        <li>Реалізувати зміну яскравості кольору та кількості «морганнь»</li>
                        <li>Оформити звіт на локальному комп'ютері</li>
                        <li>Запушити лабораторну в GitHub Classroom</li>
                        <li>В Google Classroom додати посилання на звіт</li>
                    </ol>
                </motion.section>

                <motion.section className="task-section" {...fadeUp(0.2)}>
                    <h2>Що нового у Lab 6</h2>
                    <ul className="features-list">
                        <li>Анімація моргання через <code>animate()</code> з framer-motion</li>
                        <li>Слайдер кількості морганнь (1–10)</li>
                        <li>Слайдер яскравості ламп (20–100%)</li>
                        <li>Лічильник кліків на кожній лампі з анімованим badge</li>
                        <li>Анімоване з'явлення / зникнення елементів</li>
                    </ul>
                </motion.section>

                <motion.div className="home-actions" {...fadeUp(0.25)}>
                    <Link to="/vertical" className="home-btn">Вертикальний →</Link>
                    <Link to="/horizontal" className="home-btn home-btn--outline">Горизонтальний →</Link>
                </motion.div>

            </div>
        </div>
    )
}