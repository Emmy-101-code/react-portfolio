import React from 'react'
import { motion } from 'framer-motion'
import avatar from '../assets/avatar.png'
import { SITE } from '../config'

export default function Hero(){
  return (
    <section id="home" className="hero container">
      <motion.div className="hero-left" initial={{x:-20, opacity:0}} animate={{x:0, opacity:1}} transition={{duration:0.6}}>
        <p className="overline">Hello — I'm</p>
        <h1>{SITE.owner} <span className="accent">{SITE.title.split('|')[0].trim()}</span></h1>
        <p className="lead">{SITE.title}</p>
         <p className="overline">I’m a tech lover and problem solver who enjoys bringing ideas to life through code.From troubleshooting issues to building beautiful, responsive web applications, I’m passionate about continuous learning and contributing to projects that make a difference.</p>
        <div className="cta">
          <a className="btn" href={SITE.resume} download>Download Resume</a>
          <a className="btn ghost" href="#contact">Contact</a>
        </div>
        {/* 
        
        <div> 
          <a href={SITE.socials.github} aria-label="GitHub"></a>
          <a href={SITE.socials.linkedin} aria-label="LinkedIn"></a>
          <a href={SITE.socials.twitter} aria-label="Twitter"></a>
        </div> 
        
        
        */}
        
        
      </motion.div>
      <motion.div className="hero-right" initial={{scale:0.98, opacity:0}} animate={{scale:1, opacity:1}} transition={{duration:0.7}}>
        <div className="avatar-wrap">
          <img src={avatar} alt="avatar" className="avatar-img"/>
        </div>
      </motion.div>
    </section>
  )
}
