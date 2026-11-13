import { useState, } from "react";

export default function login() {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [loginStatus, setLoginStatus] = useState('');





  function loginButton() {
    if (!username.trim() || !password.trim()) {
      setLoginStatus("Please enter both username and password.");
      return;
    }

    // Update state when inputs are valid
    setLoginStatus(`Welcome back, ${username}!`);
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