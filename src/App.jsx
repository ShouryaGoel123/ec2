import React from 'react'
import Navbar from './global/Navbar'
import Homepage from './components/Homepage'
import Aboutuspage from './components/Aboutuspage'
import Footer from './global/Footer'
import {Routes,Route} from 'react-router-dom';
const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
     <Route path='/' element={<Homepage/>}/>
     <Route path='/aboutus' element={<Aboutuspage/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App