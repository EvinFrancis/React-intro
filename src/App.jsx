import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Demo from './Demo' 
import Student from './Student'

function App() {
  const [count, setCount] = useState(0)

  return (
    //root div
    <div>
      <Demo></Demo>

    <h1>Hello</h1>
        <h1>Hello newnpm </h1>
<Student></Student>
    </div>
  )
}

export default App
