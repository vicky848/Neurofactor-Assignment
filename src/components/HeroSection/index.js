import Navbar from '../Navbar'
import './index.css'

const HeroSection = () => {
  return (
    <div className = "bg-container">
      <Navbar/>


      <div className='welcome-card'>
        <h1 className='welcome-heading'>WELCOME TO CHUTNEE</h1>
        <button className='welcome-button view'>VIEW MENU ＞</button>
        <button className='welcome-button book '>BOOK A TABLE ＞</button>

      </div>
      
    </div>
  )
}

export default HeroSection
