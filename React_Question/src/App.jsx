import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Counter from './Components/Counter'
import Countdown from './Components/Countdown'
import Navbar from './Components/Navbar'
import Welcome from './Components/Welcome'
import Countdown2 from './Components/Countdown2'
import ApiFetching from './Components/ApiFetching'
const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' element={<Welcome />} />
        <Route path='/counter' element={<Counter />} />
        <Route path='/countdown' element={<Countdown />} />
        <Route path='/countdown-2' element={<Countdown2 />} />
        <Route path='/api' element={<ApiFetching />} />
      </Routes>
    </Router>
  )
}

export default App