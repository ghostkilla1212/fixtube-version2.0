import { useRef } from "react";
import Draggable from "react-draggable";
import './slider.css'


export default function Imageslider() {
     return (
        <div className="gallery-slider">
            <img src="/src/assets/fixtube images/image 1.jpg" alt="image"></img>
            <img src="/src/assets/fixtube images/image 2.jpg" alt="image"></img>
            <img src="/src/assets/fixtube images/image 3.jpg" alt="image"></img>
        </div>
     )
  
}


