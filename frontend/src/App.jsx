import { useState } from 'react'
import './style/index.css'
import NavBar from './Component/NavBar'
import { Routes, Route } from 'react-router-dom'
import AddTask from './Component/AddTask'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <NavBar/>
    <Routes>
    <Route path='/' element={<h1>Task List</h1>} />
    <Route path='/add' element={<AddTask/>} />
     </Routes>  
        </>
    
  )
}

export default App
