import React from 'react'
import './interview.css'
import photo from './photo_2024-06-30_22-32-20.jpg'
import inst from './instagram.png'
import gmail from './mail.png'
import teleg from './telegram.png'
import steam from './steam.png'

function Interview() {
  const onEnter = () => {}
  return (
    <div className="main">
      <div className="container">
        <img src={photo} className="img" />
        <div className="text">
          <h1>Hello everyone!</h1>
          <p>My name is Matvii, I'm glad to see you in my personal website</p>
          <button className="resumeButton" type="button" onClick={onEnter}>
            Go to my Resume
          </button>
          <p>You can find me there:</p>
          <div className="social">
            <a href="instagram.com">
              <img src={inst} className="socmed" />
            </a>
            <a href="telegram.com">
              <img src={teleg} className="socmed" />
            </a>
            <a href="steam.com">
              <img src={steam} className="socmed" />
            </a>
            <a href="gmail.com">
              <img src={gmail} className="socmed" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Interview
