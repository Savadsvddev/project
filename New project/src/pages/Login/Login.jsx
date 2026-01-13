import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [number, setNumber] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!number || !password) {
      alert("Number and password are required");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:3000/login", {
        number,
        password,
      });

      const { token } = res.data;

      // Store token in localStorage (or cookies)
      localStorage.setItem("token", token);

      // Clear inputs
      setNumber("");
      setPassword("");

      console.log("JWT Token:", token);
      alert("Login Success");
      navigate("/add-page");
    } catch (err) {
      console.error(err);
      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Server error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-wrap">
      <div className="register-contents">
        <h3 style={{ display: "flex", justifyContent: "center" }}>Login</h3>

        <div className="register-input">
          <label>
            Number <span style={{ color: "red" }}>*</span>
          </label>
          <input
            placeholder="Enter Number"
            type="text"
            onChange={(e) => {
              const onlyNumbers = e.target.value.replace(/[^0-9]/g, "");
              if (onlyNumbers.length <= 10) {
                setNumber(onlyNumbers);
              }
            }}
            value={number}
          />
        </div>
        <div className="register-password">
          <label>
            Password <span style={{ color: "red" }}>*</span>
          </label>
          <input
            placeholder="Enter Password"
            type={showPassword ? "password" : "text"}
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          <span
            className="pass-eye"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
          </span>
        </div>
        <div className="register-btn-wrap">
          <button className="register-btn" onClick={handleLogin}>
           {loading?"Login...":"Login"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
