import './category.css';
import '../mobile/category.mobile.css';


export default function Categories() {
  return (
    <div className="category-container">
      <button className="style-btn">Horror</button>
      <button className="style-btn">Action</button>
      <button className="style-btn">Funny</button>
      <button className="style-btn">Chartoon</button>
    </div>
  );
}
