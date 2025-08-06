import React, { useState } from 'react'
import styles from './interview.module.css'
import photo from './photo_2024-06-30_22-32-20.jpg'
import inst from './instagram.png'
import gmail from './mail.png'
import teleg from './telegram.png'
import steam from './steam.png'

function Interview({ onEnter }) {
  const [fadeOut, setFadeOut] = useState(false)

  const handleClick = () => {
    setFadeOut(true)
    setTimeout(() => {
      onEnter()
    }, 500)
  }

  return (
    <div className={`${styles.main} ${fadeOut ? styles.fadeOut : ''}`}>
      <div className={styles.container}>
        <img src={photo} className={styles.img} />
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
            <a href="https://instagram.com">
              <img src={inst} className={styles.socmed} />
            </a>
            <a href="https://telegram.org">
              <img src={teleg} className={styles.socmed} />
            </a>
            <a href="https://store.steampowered.com">
              <img src={steam} className={styles.socmed} />
            </a>
            <a href="mailto:youremail@gmail.com">
              <img src={gmail} className={styles.socmed} />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Interview
