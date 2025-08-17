import React, { useRef, useState, useEffect } from 'react'
import photo from './photo_2025-07-19_11-28-18.jpg'
import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'
import styles from './resume.module.css'

function Resume({ onBack }) {
  const resumeRef = useRef(null)

  const downloadPDF = () => {
    const element = resumeRef.current
    if (!element) {
      console.error('Resume block not found')
      return
    }
    html2canvas(element, {
      backgroundColor: '#ffffff', // білий фон
      scale: 4, // збільшує деталізацію
      useCORS: true,
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save('Resume.pdf')
    })
  }

  const [fadeOut, setFadeOut] = useState(false)
  const [fadeState, setFadeState] = useState('')

  const handleBack = () => {
    setFadeState('fadeOut')
    setTimeout(() => {
      onBack()
    }, 500)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeState('fadeIn')
    }, 50) // 50ms достатньо, щоб браузер застосував початковий стиль
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={`${styles.main} ${styles[fadeState]}`}>
      <div className={styles.container}>
        <div ref={resumeRef}>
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
            <div className={styles.hr}></div>
            <section className={styles.general}>
              <p className={styles.gen}>Skills</p>
              <div className={styles.skills}>
                <p>Front-end WEB-dev | Microsoft Office | Adobe Photoshop</p>

                <p>Communication | Strategic planning | Just funny guy ;)</p>
              </div>
            </section>
            <div className={styles.hr}></div>
            <section className={styles.general}>
              <p className={styles.gen}>Interests in Tech</p>
              <div className={styles.interests}>
                <p>Front-end dev | Game dev | Back-end dev</p>

                <p>Graphic design | AI | UI/UX design</p>
              </div>
            </section>
            <div className={styles.hr}></div>
            <section className={styles.general}>
              <p className={styles.gen}>Education</p>
              <div className={styles.educ}>
                <div className={styles.school}>
                  <p className={styles.educSchool}>SECONDARY SCHOOL</p>
                  <p className={styles.educText}>
                    KRYVYI RIH, UKRAINE | SEP 2014 - MAY 2023
                  </p>
                </div>
                <div className={styles.school}>
                  <p className={styles.educSchool}>COLLEGE</p>
                  <p className={styles.educText}>
                    KRYVYI RIH, UKRAINE | SEP 2023 - (MAY 2027)
                  </p>
                </div>
                <div className={styles.school}>
                  <p className={styles.educSchool}>ONLINE COURSES</p>
                  <ol className={styles.ol}>
                    <li>
                      <p className={styles.educText}>
                        WEB-DEVELOPMENT | SEP 2021 - JUN 2022
                      </p>
                    </li>
                    <li>
                      <p className={styles.educText}>
                        JAVASCRIPT | JUN 2024 - AUG 2024
                      </p>
                    </li>
                    <li>
                      <p className={styles.educText}>
                        REACT, REDUX | JUN 2025 - AUG 2025
                      </p>
                    </li>
                  </ol>
                </div>
              </div>
            </section>
            <div className={styles.hr}></div>
            <section className={styles.general}>
              <p className={styles.gen}>Languages</p>
              <div className={styles.educ}>
                <div className={styles.school}>
                  <p className={styles.educSchool}>UKRAINIAN</p>
                  <p className={styles.educText}>NATIVE</p>
                </div>
                <div className={styles.school}>
                  <p className={styles.educSchool}>ENGLISH</p>
                  <p className={styles.educText}>PRE-INTERMEDIATE</p>
                </div>
                <div className={styles.school}>
                  <p className={styles.educSchool}>POLISH</p>
                  <p className={styles.educText}>ELEMENTARY</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <div className={styles.footer}>
        {/* <div className={styles.hr}></div> */}
        <div className={styles.buttons}>
          <button className={styles.preview} onClick={handleBack}>
            ⬅ Back to preview
          </button>
          <button className={styles.download} onClick={downloadPDF}>
            📄 Download as PDF
          </button>
          <button
            className={styles.github}
            onClick={() => window.open('https://github.com/MBarylo', '_blank')}
          >
            🌐 My GitHub
          </button>
          <button
            className={styles.telegram}
            onClick={() => window.open('https://t.me/your-channel', '_blank')}
          >
            📢 My Telegram
          </button>
        </div>
      </div>
    </div>
  )
}

export default Resume
