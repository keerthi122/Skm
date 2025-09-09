import {BrowserRouter, Route, Routes,Link} from 'react-router-dom'
import React from 'react';
import viteLogo from '/vite.svg'
import './App.css'
import './project/skm.css';
import Contact from './project/Contact';
import Home from './project/Home';
import About from './project/About';

function App() {

  return (
    <>
      <div className='Top'>
         <BrowserRouter>
        <header className='title'>
        <h1 className='brand'>SKM TOURS AND TRAVELS</h1>
        <nav className='nav'>
        <Link to ="/"> HOME </Link> {"" }
        <Link to ="/about">ABOUT</Link> {""}
        <Link to ="/contact">CONTACT</Link>
        </nav> <br />
        </header>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
          </BrowserRouter>
          </div>
    </>
  )
}
export default App;
