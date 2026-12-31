import { BrowserRouter, Routes, Route, Link } from 'react-router'
import './App.css'

const Home = () => <h1>Welcome</h1>
const Projects = () => <h1>Projects</h1>
const Aboutme = () => <h1>About me</h1>
const Contact = () => <h1>Contact</h1>

function App() {
  return (
    <BrowserRouter>
      <header className="header">
        <Link to="/" className="logo">BernaCreates.com</Link>
        <nav className="nav">
          <Link to="/about">About me</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<Aboutme />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
