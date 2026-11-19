import { useRef } from "react";
import Draggable from "react-draggable";


export default function Topbutton() {
    const nodeRef = useRef(null) /*nodeRef ist der name, useRef ist ein react hook, null bedeutet dass die searchbar sich nicht bewegt*/
    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };
    return (
        <Draggable nodeRef={nodeRef}>
 <button ref={nodeRef} onClick={scrollTop} className="top-btn">
            <img src="/src/assets/logo/icon ordner/top.png"></img>
        </button> 
        </Draggable>     
  );
}