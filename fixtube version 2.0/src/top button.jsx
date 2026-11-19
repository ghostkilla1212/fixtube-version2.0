
export default function Topbutton() {
    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };
    return (
        <button onClick={scrollTop} className="top-btn">
            <img src="/src/assets/logo/icon ordner/top.png"></img>
        </button>      
  );
}