import React, { useEffect, useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("login") === "true";
    if (isLoggedIn) {
      navigate("/show"); 
    }
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    const storedData = JSON.parse(localStorage.getItem("profileData")) || [];
  
    if (storedData.length === 0) {
      setErrors({ general: "No profile data found. Please register first." });
      return;
    }
  
    const validationErrors = {};
    if (!email) validationErrors.email = "Email is required.";
    if (!password) validationErrors.password = "Password is required.";
    setErrors(validationErrors);
  
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
  
    const user = storedData.find((user) => user.Email === email);
    
    if (user) {
      if (user.Password === password) {
        localStorage.setItem("login", "true");
        localStorage.setItem("loginUser", JSON.stringify(user));
        navigate("/show");
      } else {
        setErrors({ general: "Invalid password. Please try again." });
      }
    } else {
      setErrors({ general: "Invalid email. Please try again." });
    }
  };
  

  return (
    <div>
      <h2 className="center">Login to Access Your Data</h2>
      <form onSubmit={handleLogin} className="myForm">
        {errors.general && (
          <p className="position" style={{ color: "red" }}>
            {errors.general}
          </p>
        )}
        <div className="margin">
          <label>Email:</label>
          <input
            type="text"
            value={email}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
          
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>
        <div className="margin">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            
          />
          {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
        </div>
        <div className="doublediv">
          <button type="submit">Login</button>
          If you are not registered, please
          <NavLink to="/register"> register now.</NavLink>
        </div>
      </form>
    </div>
  );
};

export default Login;
