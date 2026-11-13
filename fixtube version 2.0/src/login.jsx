import { useState, } from "react";

export default function login() {
 function loginButton() {
  alert('Logged in successfully')
 }




  return (
    <div className="login-container">
        <input type="text" placeholder="username" name="uname" required></input>
         <input type="password" placeholder="Enter Password" name="psw" required></input>

         <button onClick={loginButton}>
          Login
         </button>
    </div>
  );
}