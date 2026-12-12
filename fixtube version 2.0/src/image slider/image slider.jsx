import './slider.css'
import React, { useState, useEffect } from 'react';
import imageOne from '../assets/fixtube images/image 1.jpg';
import imageTwo from '../assets/fixtube images/image 2.jpg';
import imageThree from '../assets/fixtube images/image 3.jpg';


export default function Imageslider() {
   const [currentIndex, setCurrentIndex] = 
   useState(0);

   useEffect(() => {
  const timer = setInterval(() => {
    setCurrentIndex((prev) => (prev + 1) % 3);
  }, 3000);

  return () => clearInterval(timer);
}, []);
     return (
 <div className="gallery-slider">
  <div className="slider" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            <img src={imageOne} alt="image"></img>
            <img src={imageTwo} alt="image"></img>
            <img src={imageThree} alt="image"></img>
        </div>
        </div>
     )
  
}