
import { useRef, useState, } from "react";

export default function login() {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [loginStatus, setLoginStatus] = useState('');


const [selectedPhoto, setSelectedPhoto] = useState (null);
const [photoUploadStatus, setPhotoUploadStatus] = useState ("idle");
const [previewUrl, setPreviewUrl] = useState(null);



function  handlePhotoSelect (event) {
  const file = event.target.files[0];

  if (file) {
  setSelectedPhoto(file);
  setPhotoUploadStatus("idle");
}
}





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
         type="file"
         accept="image/*"
         onChange={(e) => {
          const file = e.target.files[0];

          if (file) {
            setPreviewUrl(URL.createObjectURL(file));
          }
         }}
         />

         <button onClick={loginButton}>
          Login
         </button>

          {loginStatus && <p>{loginStatus}</p>}

    </div>

  );
};