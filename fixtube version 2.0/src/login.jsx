
import { useRef, useState, } from "react";
import './login.css';

export default function login() {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [loginStatus, setLoginStatus] = useState('');
const [previewUrl, setPreviewUrl] = useState(null);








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

         <input
         className="profile-input"
         type="file"
         accept="image/*"
         onChange={(e) => {
          const file = e.target.files[0];

          if (file) {
            setPreviewUrl(URL.createObjectURL(file));
          }
         }}
         />

         {previewUrl && (
  <img
    src={previewUrl}
    alt="Profile Preview"
  />
)}
      
         <button onClick={loginButton}>
          Login
         </button>

          {loginStatus && <p>{loginStatus}</p>}

 </div>

  );
};