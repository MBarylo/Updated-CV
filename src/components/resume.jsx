import React from 'react'
import photo from './photo_2025-07-19_11-28-18.jpg'
import styles from './resume.module.css'

function Resume() {
  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerText}>
            <p className={styles.prof}>Junior WEB-developer</p>
            <h1 className={styles.name}>BARYLO MATVII</h1>
            <p className={styles.desc}>
              Hey, nice to meet you! Here you will get to know me better :)
            </p>
          </div>
          {/* <img src={photo} className={styles.img} alt="" /> */}
        </div>
        <div className={styles.info}>
          <h2 className={styles.gen}>General information</h2>
        </div>
      </div>
    </div>
  )
}

export default Resume
