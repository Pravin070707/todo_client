import React from 'react'
import './css/Footer.css'
import image from './Assets/image.png'
import imagg1 from './Assets/imagg1.png'
import img2 from './Assets/img2.png'



const Footer = () => {
  return (
    <div className='FOOTER'>
        <div className='div'>

            <ul className='list'>
                <li >BMW</li>
                <li>PORSCHE</li>
                <li>DODGE</li>
            </ul>
        </div>
        <div className='img'>
            <img src={image} alt='images'></img>
            <img src={img2} alt='images'></img>
        </div>
    </div>
  )
}

export default Footer