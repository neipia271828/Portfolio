import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Articles from "./pages/Articles";
import Links from "./pages/Links";
import Article from "./pages/Article"
import RamanujanPiPage from "./pages/RamanujanPiPage"
import Minesweeper from "./pages/Minesweeper"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/links" element={<Links />} />
        <Route path="/articles/:id" element={<Article />} />
        <Route path="/projects/ramanujan-pi" element={<RamanujanPiPage />} />
        <Route path="/projects/minesweeper" element={<Minesweeper />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App