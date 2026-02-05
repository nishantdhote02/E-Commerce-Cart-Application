import React from 'react'
import Navbar from './components/Navbar'
import AppRouter from './Router/AppRouter'

const App = () => {
  return (
    <div>
      <Navbar/>
      <AppRouter/>
    </div>
  )
}

export default App