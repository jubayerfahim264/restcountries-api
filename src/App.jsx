import "./App.css";
import { Routes, Route } from "react-router-dom";
import Converter from "./components/Converter/Converter";
import Home from "./components/Home/Home";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/converter" element={<Converter />} />
      </Routes>
    </>
  );
}

export default App;
