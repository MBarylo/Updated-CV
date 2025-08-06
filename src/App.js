import './App.css'
import { useState } from 'react'
import Interview from './components/interview/interview'
import Resume from './components/resume'

function App() {
  const [showInterview, setShowInterview] = useState(true)

  const handleEnter = () => {
    setShowInterview(false)
  }
  return (
    <div className="App">
      {showInterview ? <Interview onEnter={handleEnter} /> : <Resume />}
    </div>
  )
}

export default App
