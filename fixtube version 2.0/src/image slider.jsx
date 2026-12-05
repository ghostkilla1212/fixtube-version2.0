import './slider.css'
import React, { useState, useEffect } from 'react';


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
            <img src="/src/assets/fixtube images/image 1.jpg" alt="image"></img>
            <img src="/src/assets/fixtube images/image 2.jpg" alt="image"></img>
            <img src="/src/assets/fixtube images/image 3.jpg" alt="image"></img>
        </div>
        </div>
     )
  
}