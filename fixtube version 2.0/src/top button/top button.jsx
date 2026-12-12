import topIcon from '../assets/logo/icon ordner/top icon.png';

export default function Topbutton() {
    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };
    return (
 <button onClick={scrollTop} className="top-btn">
            <img src={topIcon}></img>
        </button> 
  );
}