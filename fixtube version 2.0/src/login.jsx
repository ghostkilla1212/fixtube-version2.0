import { useState, } from "react";

export default function login() {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [loginStatus, setLoginStatus] = useState('');


function loginButton() {
  if (!username || ! password) {
    setLoginStatus("please log in ")
      return;
    }
  }


  return (
    <div className="login-container">
        <input type="text" placeholder="username" name="uname" value={username} onChange={(e) => setUsername(e.target.value)} required></input>
         <input type="password" placeholder="Enter Password" name="psw" value={password} onChange={(e) => setPassword(e.target.value)} required></input>

         <button onClick={loginButton}>
          Login
         </button>

          {loginStatus && <p>{loginStatus}</p>}
    </div>
  );
};