import './index.css'

const About = () => {
  return (
    <div className='about-container'>
       <div className='about-card'>
         <div className='about-content'>
            <h1 className='about-heading'>where tradition meets innovation in every bite.</h1>
            <p className='about-text'>Founded by a passionate husband-and-wife duo, 
                Chutnée is London’s go-to for a bold and refreshing twist on South Asian street food. 
                Our dishes are crafted from cherished family recipes using hand-picked ingredients,
                 blending authentic flavours with Western finesse.
                 From signature chaii to inventive plates paired with our vibrant chutneys,
                every bite is made to surprise and comfort. More than a café,
               our House of Chaii is an experience—where rich teas, soulful food, 
               and fusion delights bring the warmth of home to every dish 
               </p>
               <button className='about-button'>VIEW ABOUT US ＞</button>

        </div>
        <div className='about-vidoe-container'>
            <video 
            className='about-video'
            src='/video/chutnee-4.mp4'
            autoPlay
            loop 
            muted 
            playsInline>

            </video>  
        </div>
       </div>

        {/* offer card */}

        <div className='offer-card-container'>
            <h1 className='offer-heading'>WHAT WE OFFER</h1>

            
               <div className='card'>
                <div className='food-item'>
                    <img src='/image/breakfast.png'   alt='breakfast' className='food-image'/>
                    <p className='foods-text'>BREAKFAST</p>
                </div>
                 <div className='food-item'>
                    <img  src='/image/street-food.png' alt='street-food'className='food-image'/>
                    <p className='foods-text'>STREET FOOD</p>
                </div>
                 <div className='food-item'>
                    <img src='/image/desserts.png' alt='desserts' className='food-image'/>
                    <p className='foods-text'>DESSERTS</p>
                </div>
               </div>


                <div className='card'>
                <div className='food-item'>
                    <img src='/image/chaii.png'  alt='chaii' className='food-image'/>
                    <p className='foods-text'>CHAII</p>
                </div>
                 <div className='food-item'>
                    <img src='/image/hot-drink.png' alt='hot-drink' className='food-image' />
                    <p className='foods-text'>HOT DRINKS</p>
                </div>
                 <div className='food-item'>
                    <img src='/image/cold-drink.png'  alt='cold-drink' className='food-image'/>
                    <p className='foods-text'>COLD DRINKS</p>
                </div>
               </div>

        </div>



     {/* why choose chutnee container */}


     <div className='why-choose-chutnee-container'>
        <img src='/image/why-choose-img.png' alt='why-chhose' className='why-choose-img'/>
        <div className='why-choose-chutnee-text-container'>
            <h1 className='why-choose-chutnee-heading'>Why Choose Chutnée</h1>
            <h6 className='why-choose-sub-heading'>Fresh Flavours. Authentic Vibes.</h6>
            <p className='why-choose-text'>Discover bold, South Asian-inspired cuisine in the heart of Southall.
                 From indulgent halal breakfasts to refined fusion plates,
                  Chutnée blends tradition with modern flair — all served in a vibrant,
                 welcoming space.</p>

                 <div className='percent-container'>
                   
                   <div>
                     <h1 className='percentage-heading'>100%</h1>
                     <p className='text'>Locally Sourced Ingredients</p>
                   </div>
                   <div>
                     <h1 className='percentage-heading'>98%</h1>
                     <p className='text'>Friendly, Attentive Service</p>
                   </div>
                   <div>
                     <h1 className='percentage-heading'>99%</h1>
                     <p className='text'>Perfect for Social Gatherings</p>
                   </div>

                 </div>
        </div>

     </div>

    </div>
  )
}

export default About
