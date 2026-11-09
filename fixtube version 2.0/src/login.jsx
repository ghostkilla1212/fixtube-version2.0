import { useState } from "react";

export default function login() {
    
  return (
    <div className="login-container">
        <input type="text" placeholder="username" name="uname" required></input>
         <input type="password" placeholder="Enter Password" name="psw" required></input>

         <button type="submit">login</button>
    </div>
  );
}