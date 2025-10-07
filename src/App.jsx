import "./App.css";
import Home from "./component/Home";
import { Route, Routes } from "react-router-dom";
import Register from "./page/Register";
import Login from "./page/Login";
import Update from "./page/Update";
import Create from "./page/Create";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/update" element={<Update />} />
      <Route path="/create" element={<Create />} />
    </Routes>
  );
}

export default App;
