import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register from "./pages/Register/Register";
import Login from "./pages/Login/Login";
import AddPage from "./pages/Add page/AddPage";
import LIstTask from "./pages/list page/LIstTask";
import PrivateRoute from "./Routes/Routes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route element={<PrivateRoute />}>
          <Route path="/add-page" element={<AddPage />} />
          <Route path="/list-page" element={<LIstTask />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
