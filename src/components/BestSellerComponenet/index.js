import './index.css'

const BestSellerComponent = () => {
  return (
    <div className='seller-container'>
        <h1 className='best-seller-heading'>BEST SELLER</h1>
        <div className='slider'>
          <div className='slides'>
            <div className='slide'>
              <img src='/image/breakfast.png' alt='food1' className='slide-food'/>
              <p className='food-text'>BREAKFAST</p>

            </div>
             <div className='slide'>
              <img src='/image/chaii.png' alt='food1' className='slide-food'/>
              <p className='food-text'>CHAII</p>

            </div>
             <div className='slide'>
              <img src='/image/street-food.png' alt='food1' className='slide-food'/>
              <p className='food-text'>STREET FOOD</p>

            </div>
             <div className='slide'>
              <img src='/image/desserts.png' alt='food1' className='slide-food'/>
              <p className='food-text'>DESSERTS</p>

            </div>
             <div className='slide'>
              <img src='/image/cold-drink.png' alt='food1' className='slide-food'/>
              <p className='food-text'>COLD DRINK</p>

            </div>
             <div className='slide'>
              <img src='/image/hot-drink.png' alt='food1' className='slide-food'/>
              <p className='food-text'>HOT DRINK</p>

            </div>
                
          </div>
         
        </div>
        <div className='button-container'>
           <button className='best-seller-btn'>VIEW MENU ＞</button>
        </div>
      
    </div>
  )
}

export default BestSellerComponent
