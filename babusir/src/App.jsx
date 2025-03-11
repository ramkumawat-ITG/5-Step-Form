import React from 'react'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Ragistration from './Ragistration'

import ShowData from './ShowData'
import Login from './Login'
import Blankpage from './Blankpage'



function App() {
  return (
    <>

    <Routes>
    <Route path='/login' element={<Login/>}/>
    <Route path='/' element={<Blankpage/>}/>
    <Route path='/register' element={<Ragistration/>}/>
    <Route path='/show' element={<ShowData/>}/>

    </Routes>
    <div className="buttons">
  </div>
    </>
  )
}

export default App
