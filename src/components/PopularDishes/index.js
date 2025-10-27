import './index.css'

const PopularDishes = () => {
  return (
    <div className='popular-dishes-container'>

        <h1 className='dishes-heading'> Most Popular Dishes </h1>
        <p className='dishes-text'>
            Get a taste of what everyone’s talking about. <br/>
            These are the Chutnée favorites our guests keep coming back for:
        </p>
        <div className='slider'>
            <div className='slides'>
                <div className='slide'>

                  <img src='/image/cake.jpg' alt='dish1' className='dishes-img'/>

                  <p className='dish-text'>CHOCOLATE CAKE</p>
                </div>

                 <div className='slide'>

                  <img src='/image/hamburger.jpg' alt='dish1' className='dishes-img'/>

                  <p className='dish-text'>BURGER</p>
                </div>

                 <div className='slide'>

                  <img src='/image/mango-shake.jpg' alt='dish1' className='dishes-img'/>

                  <p className='dish-text'>MANGO SHAKE</p>
                </div>

                 <div className='slide'>

                  <img src='/image/panipuri.jpg' alt='dish1' className='dishes-img'/>

                  <p className='dish-text'>PANI PURI</p>
                </div>

            </div>

        </div>


         <button className='dishes-btn'>VIEW MENU ＞ </button>

               {/* ABOUT US CARD */}



         <div className='about-container'>
            <h1 className='about-us-heading'>About Us <br/> Love About Us</h1>

         </div>
         <div className='rating-card'>
          <div className='rating-text-cont'>
            
            <p>
              <span> ⭐⭐⭐⭐⭐</span>
              <br/>
               
              NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts,
               French-inspired pastries, and halal dishes crafted with care.
                A luxurious experience awaits, whether for coffee or a full meal.
                <br/>
                Anu Ajit
            </p>
            
          </div>
          <div className='rating-text-cont'>
            <p>
               <span> ⭐⭐⭐⭐⭐</span>
              <br/>
              NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts,
               French-inspired pastries, and halal dishes crafted with care.
                A luxurious experience awaits, whether for coffee or a full meal.
                <br/>
                Anu Ajit
            </p>
            
          </div>
          <div className='rating-text-cont'>
            <p>
               <span> ⭐⭐⭐⭐⭐</span>
              <br/>
              NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts,
               French-inspired pastries, and halal dishes crafted with care.
                A luxurious experience awaits, whether for coffee or a full meal.
                <br/>
                Anu Ajit
            </p>
            
          </div>

         </div>


      
    </div>
  )
}

export default PopularDishes
