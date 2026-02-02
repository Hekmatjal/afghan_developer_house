import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";



import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/css/style.scss";
import "./assets/css/contact.scss";
import "./assets/css/about.scss";
import "./assets/css/project.scss";
import "./assets/css/blog.scss";
import "./assets/css/team.scss";
import Home from "./components/frontend/Home";
import About from "./components/frontend/About";
import Contact from "./components/frontend/Contact";
import Community from "./components/frontend/Community";
import Project from "./components/frontend/Project";
import Blog from './components/frontend/Blog';
import Team from "./components/frontend/Team";
function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/aboutus" element={<About />} />
        <Route path="/contactus" element={<Contact />} />
        <Route path="/community" element={<Community />} />
        <Route path="/project" element={<Project />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/ourteam" element={<Team />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
