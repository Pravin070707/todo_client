import React, { useState } from 'react'
import bc from './Assets/bc.jpg'
import bc2 from './Assets/bc2.jpg'
import SplitText from './SplitText'
import './css/Home.css'

const Home = () => {
    const[pic,setPic]=useState(bc)
    function changepic(){
        setPic(bc2)
    }

    function back(){
        setPic(bc)
    }
    
const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};
  return (
    <div className='home'>
        <hi className="hello">
            <SplitText
  text="Hello, I Am  Pravin!"
  className="text-2xl font-semibold text-center"
  delay={100}
  duration={0.6}
  ease="power3.out"
  splitType="chars"
  from={{ opacity: 0, y: 40 }}
  to={{ opacity: 1, y: 0 }}
  threshold={0.1}
  rootMargin="-100px"
  textAlign="center"
  onLetterAnimationComplete={handleAnimationComplete}
/>
        </hi>
        
        <div className='back'>
        <img src={pic} alt="" onMouseEnter={changepic} onMouseLeave={back}/>
        </div>
        
        
         </div>
  )
}

export default Home