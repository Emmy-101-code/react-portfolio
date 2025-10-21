import React, { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { SITE } from './config'

export default function App(){
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])
  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <div className="app">
      <Nav site={SITE} theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero site={SITE} />
        <About site={SITE} />
        <Projects />
        <Contact site={SITE} />
      </main>
      <Footer site={SITE} />
    </div>
  )
}
