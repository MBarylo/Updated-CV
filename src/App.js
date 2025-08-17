import './App.css'
import { useState } from 'react'
import Interview from './components/interview/interview'
import Resume from './components/resume'

function App() {
  const [showInterview, setShowInterview] = useState(true)

  const handleEnter = () => {
    setShowInterview(false)
  }
  const handleBack = () => {
    setShowInterview(true)
  }
  return (
    <div className="App">
      {showInterview ? (
        <Interview onEnter={handleEnter} />
      ) : (
        <Resume onBack={handleBack} />
      )}
    </div>
  )
}

export default App
