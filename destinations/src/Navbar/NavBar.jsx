
import { Link } from 'react-router-dom'
import './NavBar.css'

const NavBar = () => {
  return (
    <div className='nav'>
      
      <h1>WELCOME!</h1>

      <div className='el'>
      <Link to='/CP'>CP</Link>
       <Link to='/RedFort'>RedFort</Link>
        <Link to='/IndiaGate'>IndiaGate</Link>
         <Link to='/HauzKhas'>HauzKhas</Link>
        </div>
        
    </div>
  )
}

export default NavBar
