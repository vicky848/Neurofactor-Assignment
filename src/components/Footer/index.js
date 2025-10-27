import { FaInstagram, FaBell ,  FaTiktok , FaPhoneAlt  } from "react-icons/fa";
import './index.css'

const Footer = () => {
  return (
    <div className='footer-container'>
        <div className='footer-card'>
            <h1 className="footer-heading">CHUTNEE</h1>
            <ul className='footer-list-container'>
                <li className='footer-list'>OUR STORY</li>
                <li className='footer-list'>MENU</li>
                <li className='footer-list'>AFTERNOON TEA</li>
                <li className='footer-list'>EVENTS</li>
                <li className='footer-list'>CHUTNEE FAMILY</li>
                <li className='footer-list'>CONTACT</li>


            </ul>

            <p className='address'>
                124 The Broadway, Southall, London, UB1 1QF <br/> <br/>
                   <i>
                    <FaPhoneAlt /> </i> 02085711688
            </p>

              <div className='icon-container'>
                  <a
            href="https://www.instagram.com/chutnee.london/reels/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="icon" />
          </a>
                 <i><FaBell  className="icon"/></i>
                 <i><FaTiktok  className="icon"/></i>
                 </div>


            
            <hr/>
           

             <p className='copy-right'>Copyright 2024 © All Rights Reserved. Developed By <span className="brand">Foood.ai</span></p>

        </div>
      
    </div>
  )
}

export default Footer
