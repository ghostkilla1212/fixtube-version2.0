import './slider.css'
import React, { useState, useEffect } from 'react';


export default function Imageslider() {
    const gallerySlider = ({images, interval = 3000}) => {
        const [currentIndex, setCurrentIndex] = useState(0)
    }
     return (
 <div className="gallery-slider">
            <img src="/src/assets/fixtube images/image 1.jpg" alt="image"></img>
            <img src="/src/assets/fixtube images/image 2.jpg" alt="image"></img>
            <img src="/src/assets/fixtube images/image 3.jpg" alt="image"></img>
        </div>
     )
  
}


