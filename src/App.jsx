import React from "react";
import { BrowserRouter as Router, Routes, Route,Link } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Home from "./components/Home";
import Userprofile from "./components/Userprofile";

function App(){
  return(
    <Router>
      <nav>
        <Link to="/ dashboard">dashboard</Link>
      </nav>
      <Routes>
        <Route path="/dashboard" element={<Dashboard/>} >
        <Route path="/home" element={<Home/>} />
         <Route path="/userprofile" element={<Userprofile/>} />
         </Route>
      </Routes>
    </Router>
  
  );
}

export default App;  
