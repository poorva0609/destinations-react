
import './index.css'
import { Routes , Route } from 'react-router-dom'
import NavBar from './Navbar/NavBar'
import CP from './Destinations/CP'
import HauzKhas from './Destinations/HauzKhas'
import RedFort from './Destinations/RedFort'
import IndiaGate from './Destinations/IndiaGate'
import Welcome from './Welcome/Welcome'

const App = () => {
  return (
    <div>
      <NavBar />
      
      <Routes>
         <Route path="/" element={<Welcome />} />
        <Route path='/CP' element={<CP />}  />
        <Route path='/HauzKhas' element={<HauzKhas />}  />
        <Route path='/RedFort' element={<RedFort />}  />
        <Route path='/IndiaGate' element={<IndiaGate />}  />
      </Routes>
    </div>
  )
}

export default App
