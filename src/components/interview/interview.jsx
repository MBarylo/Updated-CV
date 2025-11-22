import React, { useState, useEffect } from 'react'
import styles from './interview.module.css'
import photo from './photo_2024-06-30_22-32-20.jpg'
import inst from './instagram.png'
import gmail from './mail.png'
import teleg from './telegram.png'
import steam from './steam.png'

function Interview({ onEnter }) {
  const [fadeState, setFadeState] = useState('') // '' | 'fadeIn' | 'fadeOut'

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeState('fadeIn')
    }, 50)
    return () => clearTimeout(timer)
  }, [])

  const handleClick = () => {
    setFadeState(true)
    setTimeout(() => {
      onEnter()
    }, 500)
  }

  return (
    <div className={`${styles.main} ${styles[fadeState]}`}>
      <div className={styles.container}>
        <img src={photo} className={styles.img} alt="My profile" />
        <div className={styles.text}>
          <h1>Hello everyone!</h1>
          <p>My name is Matvii, I'm glad to see you in my personal website</p>
          <button
            className={styles.resumeButton}
            type="button"
            onClick={handleClick}
          >
            Go to my Resume
          </button>
          <p>You can find me there:</p>
          <div className={styles.social}>
            <a href="https://www.instagram.com/_kachka_matviiko_?igsh=MWF2aWFmY3l4enNuaw==">
              <img src={inst} className={styles.socmed} alt="instagram" />
            </a>
            <a href="https://t.me/+Au_Re-4TMxsxNjUy">
              <img src={teleg} className={styles.socmed} alt="telegram" />
            </a>
            <a href="https://steamcommunity.com/profiles/76561199403592687/">
              <img src={steam} className={styles.socmed} alt="steam" />
            </a>
            <a href="mailto:matveybarilo06@gmail.com">
              <img src={gmail} className={styles.socmed} alt="gmail" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Interview
