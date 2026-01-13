import React, { useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { firestore } from "../../firebaseconfig";
import { doc, setDoc } from "firebase/firestore";

function Register() {
  const navigate = useNavigate();
  const db = firestore;
  const [data, setData] = useState({
    name: "",
    number: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  if (!data.password === data.confirmPassword) {
    alert("password does not match");
    return;
  }
  const docId = Date.now().toString();
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.name || !data.number || !data.password) {
      alert("All fields are required");
      return;
    }

    try {
      await setDoc(doc(db, "USERS", docId), {
        NAME: data.name,
        NUMBER: data.number,
        PASSWORD: data.password,
      });

      alert("User added successfully");

      setData({ name: "", number: "", password: "", confirmPassword: "" });
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Error adding user");
    }
  };

  return (
    <div className="register-wrap">
      <div className="register-contents">
        <h3 style={{ display: "flex", justifyContent: "center" }}>Register</h3>
        <div className="register-input">
          <label>
            Name <span style={{ color: "red" }}>*</span>
          </label>
          <input
            placeholder="Enter Name"
            type="text"
            onChange={(e) => setData({ ...data, name: e.target.value })}
            value={data.name}
          />
        </div>
        <div className="register-input">
          <label>
            Number <span style={{ color: "red" }}>*</span>
          </label>
          <input
            placeholder="Enter Number"
            type="text"
            onChange={(e) => {
              const onlyNumbers = e.target.value
                .replace(/\D/g, "")
                .slice(0, 10);
              setData({ ...data, number: onlyNumbers });
            }}
            value={data.number}
          />
        </div>
        <div className="register-password">
          <label>
            Password <span style={{ color: "red" }}>*</span>
          </label>
          <input
            placeholder="Enter Password"
            type={showPassword ? "password" : "text"}
            onChange={(e) => setData({ ...data, password: e.target.value })}
            value={data.password}
          />
          <span
            className="pass-eye"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
          </span>
        </div>
        <div className="register-confirm-password">
          <label>
            Confirm password <span style={{ color: "red" }}>*</span>
          </label>
          <input
            placeholder=" Confirm password"
            type={showConfirmPassword ? "password" : "text"}
            onChange={(e) =>
              setData({ ...data, confirmPassword: e.target.value })
            }
            value={data.confirmPassword}
          />
          <span
            className="pass-eye-confirm"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? <FaRegEye /> : <FaRegEyeSlash />}
          </span>
        </div>
        <div className="register-btn-wrap">
          <button className="register-btn" onClick={handleSubmit}>
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;
