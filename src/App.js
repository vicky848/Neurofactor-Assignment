import About from './components/About';
import BestSellerComponent from './components/BestSellerComponenet';
import Footer from './components/Footer';
import Header from './components/Header';

import HeroSection from './components/HeroSection';
import OurGallery from './components/OurGallery';
import PopularDishes from './components/PopularDishes';
import ReserveComponent from './components/ReserveComponent';


function App() {
  return (
    <div className="App">
      <Header/>
      <HeroSection/>
      <About/>
      <BestSellerComponent/>
      <ReserveComponent/>
      <PopularDishes/>
      <OurGallery/>
      <Footer/>
    </div>
  );
}

export default App;
