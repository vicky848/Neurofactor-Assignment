
  import { FaInstagram, FaBell ,  FaTiktok  , FaMapMarkerAlt } from "react-icons/fa";
import './index.css'


const Header = () => {
  return (

  <div className='header-container'>
   <div className='content'>
    <i><FaMapMarkerAlt className="header-icon"/></i>
     <p className='paragraph'>    124 The Broadway, Southall, London, UB1 1QF
          📞  02085711688</p>

            </div>

  <div className='header-icon-container'>
      <a
         href="https://www.instagram.com/chutnee.london/reels/"
          target="_blank"
          rel="noopener noreferrer">
          <FaInstagram className="header-icon" />
          </a>
    <i><FaBell   className="header-icon"/></i>
    <i><FaTiktok   className="header-icon"/></i>
      
      

   </div>
  </div>



 
    
  )
}

export default Header
