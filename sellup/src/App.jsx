import { useState } from 'react'
import './App.css'
import Home from './components/Home.jsx'
import Aside from './components/Aside.jsx'

function App() {

  return (
    <div className='container'>
      <aside><Aside /></aside>
      <main><Home /></main>
    </div>
  )
}

export default App
