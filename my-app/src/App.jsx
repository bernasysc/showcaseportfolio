import { BrowserRouter, Routes, Route, Link } from 'react-router'

const Home = () => <h1>Home</h1>
const Projects = () => <h1>Projects</h1>
const About = () => <h1>About</h1>
const Contact = () => <h1>Contact</h1>

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/projects">Projects</Link> | <Link to="/about">About</Link> | <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
