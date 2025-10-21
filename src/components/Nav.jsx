import React, {useState} from 'react'
import { FaMoon, FaSun, FaBars, FaTimes } from 'react-icons/fa'

export default function Nav({site, theme, toggleTheme}){
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">{site.name}</div>
        <nav className={`links ${open ? 'open' : ''}`}>
          <a href="#home" onClick={()=>setOpen(false)}>Home</a>
          <a href="#about" onClick={()=>setOpen(false)}>About</a>
          <a href="#projects" onClick={()=>setOpen(false)}>Projects</a>
          <a href="#contact" onClick={()=>setOpen(false)}>Contact</a>
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <FaSun/> : <FaMoon/>}
          </button>
          <button className="hamburger" onClick={()=>setOpen(o=>!o)} aria-label="Open menu">
            {open ? <FaTimes/> : <FaBars/>}
          </button>
        </div>
      </div>
    </header>
  )
}
