import { useState } from 'react'
import './App.css'
import Home from './components/Home.jsx'
import Messenger from './components/Messenger/Messenger.jsx'
import Aside from './components/Aside.jsx'
import Routing from './routes/Routes.jsx'
import Header from './components/Header/Header.jsx'

function App() {

  return (
    <div className='container'>
      <aside><Aside /></aside>
      <main>
         <div className="main-components messenger-container">
            <Header />
            <div className="main-components-container">
              <Routing />
            </div>
          </div>
        </main>
    </div>
  )
}

export default App
