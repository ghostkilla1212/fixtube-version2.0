import { useState } from "react";
import './category.css';

export default function Categories() {
  return (
    <div className="category-container">
      <button className="style-btn">1900</button>
      <button className="style-btn">1920</button>
      <button className="style-btn">1940</button>
      <button className="style-btn">1950</button>
      <button className="chartoon-btn">Chartoon World</button>
    </div>
  );
}
