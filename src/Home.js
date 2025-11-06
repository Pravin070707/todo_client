import React, { useState } from 'react'
import bc from './Assets/bc.jpg'
import bc2 from './Assets/bc2.jpg'
import './css/Home.css'

const Home = () => {
    const[pic,setPic]=useState(bc)
    function changepic(){
        setPic(bc2)
    }

    function back(){
        setPic(bc)
    }
  return (
    <div className='home'>
        <h1>
            WELCOME TO HOMEPAGE

        </h1>
        <div className='back'>
        <img src={pic} alt="" onMouseEnter={changepic} onMouseLeave={back}/>
        </div>
        
        
         </div>
  )
}

export default Home