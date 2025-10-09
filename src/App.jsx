import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AgendarSita from "./pages/AgendarSita";

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cita" element={<AgendarSita />} />
        </Routes></BrowserRouter>
    </>
  );
}

export default App;
