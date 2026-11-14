
import { useRef, useState, } from "react";

export default function login() {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [loginStatus, setLoginStatus] = useState('');
const [previewUrl, setPreviewUrl] = useState('');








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

<div className="profile-container">
  <p className="profile-container">Upload a profile picture ⬇️</p>
        <input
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
</div>
 
      
         <button onClick={loginButton}>
          Login
         </button>

          {loginStatus && <p>{loginStatus}</p>}

 </div>

  );
};