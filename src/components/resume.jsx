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
          <img src={photo} className={styles.img} alt="" />
        </div>
        <div className={styles.info}>
          <section className={styles.general}>
            <p className={styles.gen}>General information</p>

            {/* <p>I'm from Kryvyi Rih (Ukraine) but now I live in Kalisz (Poland). I'm in third-year student at college. </p> */}

            <ul className={styles.ulli}>
              <li>
                <p>I'm from Kryvyi Rih, Ukraine</p>
              </li>
              <li>
                <p>Now I'm in Kalisz, Poland</p>
              </li>
              <li>
                <p>29.03.2007</p>
              </li>
              <li>
                <p>Student</p>
              </li>
            </ul>
          </section>
          <hr />
          <section>
            <p className={styles.gen}>Skills</p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Resume
